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

## Batch 006 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Albergo Il Casone - Il Casone Srl
- **id:** `8f1be898-c64f-4d4e-8e7e-085b7080beea`
- **source:** onboarding
- **slug:** `albergo-il-casone-il-casone-srl-acerenza`
- **città:** Acerenza
- **indirizzo:** CTR. CASONE BOSCO S. GIULIANO, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-casone-il-casone-srl-acerenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15174354211268287693&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-casone-il-casone-srl-acerenza.it.html

### 2. Antica Dimora del Drengot
- **id:** `0dfcf4b9-7358-4d27-a43d-43e0b163f400`
- **source:** onboarding
- **slug:** `antica-dimora-del-drengot-acerenza`
- **città:** Acerenza
- **indirizzo:** Via Boreale, 5, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-del-drengot-acerenza
- **sito:** https://staytrip.eu/antica-dimora-del-drengot-acerenza/
- **Google Maps:** https://maps.google.com/?cid=3802748124969002785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-del-drengot-acerenza.it.html

### 3. Casa Normanna
- **id:** `70014148-8fb5-4b4e-8ae5-25cb643c570d`
- **source:** onboarding
- **slug:** `casa-normanna-acerenza`
- **città:** Acerenza
- **indirizzo:** Via N. Sole, 9, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-normanna-acerenza
- **sito:** https://www.booking.com/hotel/it/casa-normanna-acerenza.it.html?label=gen173nr-1DCAsocUIWY2FzYS1ub3JtYW5uYS1hY2VyZW56YUgUWARocYgBAZgBFLgBGMgBDNgBA-gBAfgBA4gCAagCBLgC2OCE6AXAAgE;sid=9de98d5e7a07df71bb5daec0b8872189;dist=0&group_adults=2&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=5782199026744492781&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-normanna-acerenza.it.html

### 4. MANTRA - Suite & Room
- **id:** `7fcedba8-7840-49b9-a24f-0a22e2aee80b`
- **source:** onboarding
- **slug:** `mantra-suite-room-acerenza`
- **città:** Acerenza
- **indirizzo:** Corso Vittorio Emanuele III, 158, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mantra-suite-room-acerenza
- **sito:** http://www.mantrasuiterooms.com/
- **Google Maps:** https://maps.google.com/?cid=10531113799942937642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mantra-suite-room-acerenza.it.html

### 5. Nido nel Borgo
- **id:** `a86cdb01-1b95-419b-b5ea-62a6762a3d28`
- **source:** onboarding
- **slug:** `nido-nel-borgo-acerenza`
- **città:** Acerenza
- **indirizzo:** Via Nicia, 85011 Acerenza PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nido-nel-borgo-acerenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1188094787555889500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nido-nel-borgo-acerenza.it.html

### 6. Agriturismo La Magione Del Capitano Vincenza
- **id:** `8af94901-ae07-466f-93fa-344793f4ab45`
- **source:** onboarding
- **slug:** `agriturismo-la-magione-del-capitano-vincenza-acerno`
- **città:** Acerno
- **indirizzo:** Via Vittorio Emanuele II, 1, 84090 Pugliano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-magione-del-capitano-vincenza-acerno
- **sito:** http://lamagionedelcapitanovincenza.com.es/
- **Google Maps:** https://maps.google.com/?cid=10228270821087060742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-magione-del-capitano-vincenza-acerno.it.html

### 7. Domus Vivian b&b
- **id:** `be5800bf-2924-4882-8309-770ded2e5bce`
- **source:** onboarding
- **slug:** `domus-vivian-b-b-acerno`
- **città:** Acerno
- **indirizzo:** Via Papa Pio XI, 62, 84090 Pratole SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-vivian-b-b-acerno
- **sito:** https://domusvivian.it/
- **Google Maps:** https://maps.google.com/?cid=2244278488126712177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-vivian-b-b-acerno.it.html

### 8. Lorenzo
- **id:** `dc44adf0-0d23-4d65-b1f5-cae7b8a93ccf`
- **source:** onboarding
- **slug:** `lorenzo-acerno`
- **città:** Acerno
- **indirizzo:** Via Mensa, 130, 84062 Monticelli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lorenzo-acerno
- **sito:** https://lorenzo.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=4019241791888233069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lorenzo-acerno.it.html

### 9. Altamu' B&B Acerra AFFITTACAMERE
- **id:** `51a3d8c9-1042-42ed-a76a-4c6aa0e03b8c`
- **source:** onboarding
- **slug:** `altamu-b-b-acerra-affittacamere-acerra`
- **città:** Acerra
- **indirizzo:** Via Gaetano Dublino, 49, 80011 Acerra NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/altamu-b-b-acerra-affittacamere-acerra
- **sito:** http://www.altamuaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=10912860562787864146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/altamu-b-b-acerra-affittacamere-acerra.it.html

### 10. Bed & Breakfast La Primavera
- **id:** `7d3a3a2d-e625-42ba-9324-46a02b1654b9`
- **source:** onboarding
- **slug:** `bed-breakfast-la-primavera-acerra`
- **città:** Acerra
- **indirizzo:** Via Alcide De Gasperi, 44, 80011 Acerra NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-primavera-acerra
- **sito:** https://www.ristoranteprimaveraacerra.it/bed-breakfast/
- **Google Maps:** https://maps.google.com/?cid=4483223769281870352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-primavera-acerra.it.html

### 11. Casa Giulia
- **id:** `975ebb4b-6279-4b24-8484-ef7f153a8641`
- **source:** onboarding
- **slug:** `casa-giulia-acerra`
- **città:** Acerra
- **indirizzo:** Via Volturno, 80011 Acerra NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-giulia-acerra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4455293812236362812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-giulia-acerra.it.html

### 12. Infinity Suite
- **id:** `f821a282-948c-4e53-b2bf-07a6e88b2a2c`
- **source:** onboarding
- **slug:** `infinity-suite-acerra`
- **città:** Acerra
- **indirizzo:** Via Spiniello, 101, 80011 Acerra NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/infinity-suite-acerra
- **sito:** https://instagram.com/infinitysuite?utm_medium=copy_link
- **Google Maps:** https://maps.google.com/?cid=4465022593208255909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/infinity-suite-acerra.it.html

### 13. La dolce sosta
- **id:** `83e39084-a387-43ee-b3e9-063e3379a193`
- **source:** onboarding
- **slug:** `la-dolce-sosta-acerra`
- **città:** Acerra
- **indirizzo:** Via Montegrappa, 30, 80011 Acerra NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-sosta-acerra
- **sito:** https://www.booking.com/Share-7pSCYH6
- **Google Maps:** https://maps.google.com/?cid=649035932113316371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-sosta-acerra.it.html

### 14. Victoria Hotel
- **id:** `397fd711-c749-46f1-aec9-9fcab9c86013`
- **source:** onboarding
- **slug:** `victoria-hotel-acerra`
- **città:** Acerra
- **indirizzo:** Via Madonnelle, 55, 80030 Castello di Cisterna NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/victoria-hotel-acerra
- **sito:** https://victoria-hotel.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=16320477963390261688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/victoria-hotel-acerra.it.html

### 15. B&B I Colori dell'Etna
- **id:** `c47fba44-5240-4804-bc33-7435365597b7`
- **source:** onboarding
- **slug:** `b-b-i-colori-dell-etna-aci-bonaccorsi`
- **città:** Aci Bonaccorsi
- **indirizzo:** Viale Giovanni Caboto, Via Portopalo, 5/7, 95037 San Giovanni la Punta CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-colori-dell-etna-aci-bonaccorsi
- **sito:** http://www.icoloridelletnabb.it/
- **Google Maps:** https://maps.google.com/?cid=8389594380426995690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-colori-dell-etna-aci-bonaccorsi.it.html

### 16. B&B La Casetta
- **id:** `b3d02774-5e15-40ac-a413-f36bab8fd87d`
- **source:** onboarding
- **slug:** `b-b-la-casetta-aci-bonaccorsi`
- **città:** Aci Bonaccorsi
- **indirizzo:** Via Francesco Crispi, 40, 95020 Aci Bonaccorsi CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casetta-aci-bonaccorsi
- **sito:** http://www.beblacasetta.com/
- **Google Maps:** https://maps.google.com/?cid=7945675539781980667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casetta-aci-bonaccorsi.it.html

### 17. Profumi di Aci - Boutique B&B
- **id:** `748075e2-83e0-42c8-8831-1a56c8ce40d8`
- **source:** onboarding
- **slug:** `profumi-di-aci-boutique-b-b-aci-bonaccorsi`
- **città:** Aci Bonaccorsi
- **indirizzo:** Via Nizzeti, 203, 95022 Nizzeti CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/profumi-di-aci-boutique-b-b-aci-bonaccorsi
- **sito:** https://www.profumidiaci.it/
- **Google Maps:** https://maps.google.com/?cid=10990835990032785741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/profumi-di-aci-boutique-b-b-aci-bonaccorsi.it.html

### 18. 4 Spa Resort Hotel
- **id:** `29fb5b66-afcb-4b21-b049-476919ed2c96`
- **source:** onboarding
- **slug:** `4-spa-resort-hotel-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Nazionale, 114, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/4-spa-resort-hotel-aci-castello
- **sito:** https://www.4spa.it/
- **Google Maps:** https://maps.google.com/?cid=977927616073158849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/4-spa-resort-hotel-aci-castello.it.html

### 19. Aci Trezza La Cornera Appartamenti Lungomare
- **id:** `c65de0c3-99ca-4d3f-8f88-70332ebb472c`
- **source:** onboarding
- **slug:** `aci-trezza-la-cornera-appartamenti-lungomare-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via A. Capparelli, 40, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aci-trezza-la-cornera-appartamenti-lungomare-aci-castello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16293412341682640173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aci-trezza-la-cornera-appartamenti-lungomare-aci-castello.it.html

### 20. b&b Borgo Marinaro
- **id:** `82c866b8-6740-4e38-99f3-9f2f69f3a1d0`
- **source:** onboarding
- **slug:** `b-b-borgo-marinaro-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Volturno, 4, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-marinaro-aci-castello
- **sito:** http://www.bbborgomarinaro.com/
- **Google Maps:** https://maps.google.com/?cid=17191667672581501023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-marinaro-aci-castello.it.html

### 21. B&B Brezza di Mare
- **id:** `98c51bf3-ebfa-49be-a0ff-dd891e335359`
- **source:** onboarding
- **slug:** `b-b-brezza-di-mare-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Livorno, 63, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-brezza-di-mare-aci-castello
- **sito:** https://bandbbrezzadimareacicastello.top/
- **Google Maps:** https://maps.google.com/?cid=547546451294660045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-brezza-di-mare-aci-castello.it.html

### 22. B&B Epos Acitrezza
- **id:** `772db7e1-760e-4759-ac3c-290699b7c0ed`
- **source:** onboarding
- **slug:** `b-b-epos-acitrezza-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Provinciale, 262, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-epos-acitrezza-aci-castello
- **sito:** http://www.bbeposacitrezza.it/
- **Google Maps:** https://maps.google.com/?cid=9723169711115626113&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-epos-acitrezza-aci-castello.it.html

### 23. B&B La Scivola Rooms
- **id:** `4ad6f98c-c6a1-498e-bdd1-8a634a33b2de`
- **source:** onboarding
- **slug:** `b-b-la-scivola-rooms-ficarazzi`
- **città:** Aci Castello
- **indirizzo:** Via Provinciale, 38, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-scivola-rooms-ficarazzi
- **sito:** http://www.lascivolarooms.it/
- **Google Maps:** https://maps.google.com/?cid=17868696455899795070&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-scivola-rooms-ficarazzi.it.html

### 24. B&B Oasis - Acitrezza
- **id:** `7913cb9d-6ea0-4bcf-9751-de60942364b2`
- **source:** onboarding
- **slug:** `b-b-oasis-acitrezza-ficarazzi`
- **città:** Aci Castello
- **indirizzo:** Via Gondar, 43, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-oasis-acitrezza-ficarazzi
- **sito:** http://www.oasis-acitrezza.com/
- **Google Maps:** https://maps.google.com/?cid=5312748717077256610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-oasis-acitrezza-ficarazzi.it.html

### 25. B&B Stella Marina
- **id:** `c5b38005-2097-44cb-910d-d6f677af2742`
- **source:** onboarding
- **slug:** `b-b-stella-marina-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Litteri, 48, 95021 Aci Trezza CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-marina-aci-castello
- **sito:** http://www.stellamarinaweb.com/
- **Google Maps:** https://maps.google.com/?cid=14367573695958110123&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-marina-aci-castello.it.html

### 26. CBH Sicitaly Group
- **id:** `e00e6633-d4f8-425f-8fea-4752e86c9afd`
- **source:** onboarding
- **slug:** `cbh-sicitaly-group-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Piave, 25, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cbh-sicitaly-group-aci-castello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2477321543473199657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cbh-sicitaly-group-aci-castello.it.html

### 27. Ciclope Resort
- **id:** `845d3e24-d8b4-428c-975c-71e62c3eff72`
- **source:** onboarding
- **slug:** `ciclope-resort-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Provinciale, 3, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ciclope-resort-aci-castello
- **sito:** https://www.hotelmalavoglia.it/
- **Google Maps:** https://maps.google.com/?cid=16318221348244229752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ciclope-resort-aci-castello.it.html

### 28. Grand Hotel Baia Verde
- **id:** `22872f17-5deb-4530-bb7d-af3e292675e0`
- **source:** onboarding
- **slug:** `grand-hotel-baia-verde-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Angelo Musco, 8, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-baia-verde-aci-castello
- **sito:** https://www.baiaverde.it/
- **Google Maps:** https://maps.google.com/?cid=9939937343488928427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-baia-verde-aci-castello.it.html

### 29. GRAND HOTEL FARAGLIONI
- **id:** `83f572f4-84ae-41e2-9334-55285f682add`
- **source:** onboarding
- **slug:** `grand-hotel-faraglioni-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Lungomare Dei Ciclopi, 115, 95021 Aci Castello CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-faraglioni-aci-castello
- **sito:** https://linktr.ee/grandhotelfaraglioni
- **Google Maps:** https://maps.google.com/?cid=7478831311839296345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-faraglioni-aci-castello.it.html

### 30. Hello B&B
- **id:** `2328393d-1e7e-4b1d-b4bc-3a1de45dfff4`
- **source:** onboarding
- **slug:** `hello-b-b-aci-castello`
- **città:** Aci Castello
- **indirizzo:** Via Pantolla, 3, 95021 Aci Trezza CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hello-b-b-aci-castello
- **sito:** http://www.hellobnb.it/
- **Google Maps:** https://maps.google.com/?cid=13592187229582795574&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hello-b-b-aci-castello.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 572 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Sol Palace
- **id:** `89ef6666-06f4-45ed-825a-48e1104435b6`
- **source:** onboarding
- **slug:** `hotel-sol-palace-sangineto`
- **città:** Sangineto
- **indirizzo:** SS 18 Tirrena Inferiore, 287, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sol-palace-sangineto
- **sito:** http://www.hotelsolpalace.com/
- **Google Maps:** https://maps.google.com/?cid=16608458084607879217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sol-palace-sangineto.it.html

### 2. LUNA E STELLE Bed e Breakfast
- **id:** `f8dc4fd4-4d02-41b7-a203-5b602396df5b`
- **source:** onboarding
- **slug:** `luna-e-stelle-bed-e-breakfast-sangineto`
- **città:** Sangineto
- **indirizzo:** Loc. Pietrabianca, 11, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luna-e-stelle-bed-e-breakfast-sangineto
- **sito:** http://www.lunaestelle.it/
- **Google Maps:** https://maps.google.com/?cid=14887500379259747796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luna-e-stelle-bed-e-breakfast-sangineto.it.html

### 3. Maripetra B&B
- **id:** `ac3790d9-2c60-4cdd-9e61-25a71171ca89`
- **source:** onboarding
- **slug:** `maripetra-b-b-sangineto`
- **città:** Sangineto
- **indirizzo:** Via Giacomo Matteotti, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maripetra-b-b-sangineto
- **sito:** https://www.maripetra.com/
- **Google Maps:** https://maps.google.com/?cid=8771208362108438879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maripetra-b-b-sangineto.it.html

### 4. Residence club sangineto
- **id:** `bd3deeff-141b-455c-a43d-0208c4545fb9`
- **source:** onboarding
- **slug:** `residence-club-sangineto-sangineto`
- **città:** Sangineto
- **indirizzo:** Viale della liberta', 44, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-club-sangineto-sangineto
- **sito:** http://www.residenceclubsangineto.it/
- **Google Maps:** https://maps.google.com/?cid=3404943139937571184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-club-sangineto-sangineto.it.html

### 5. Santa Rosa Centro Vacanze
- **id:** `867befc6-e40f-474d-b017-38290a9e5f5f`
- **source:** onboarding
- **slug:** `santa-rosa-centro-vacanze-sangineto`
- **città:** Sangineto
- **indirizzo:** Via Aldo Moro Quinta Traversa, 87020 Sangineto CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/santa-rosa-centro-vacanze-sangineto
- **sito:** https://www.santarosacentrovacanze.it/
- **Google Maps:** https://maps.google.com/?cid=13842720719877353712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/santa-rosa-centro-vacanze-sangineto.it.html

### 6. Hotel paradise
- **id:** `ffc0de31-19c2-42b1-866b-303b4743e423`
- **source:** onboarding
- **slug:** `hotel-paradise-sanguinetto`
- **città:** Sanguinetto
- **indirizzo:** Via Dossi, 149, 37058 Sanguinetto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradise-sanguinetto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5670927548362461565&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradise-sanguinetto.it.html

### 7. Rooster Hotel
- **id:** `3b8fa9e5-0651-4e97-a3c7-201d717fd49a`
- **source:** onboarding
- **slug:** `rooster-hotel-sanguinetto`
- **città:** Sanguinetto
- **indirizzo:** Corso V. Emanuele II, 18, 37058 Sanguinetto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooster-hotel-sanguinetto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16829553604921999157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooster-hotel-sanguinetto.it.html

### 8. B&B La Corte dei Pozzi
- **id:** `7016b284-a44b-4ff3-a46f-bccce16fea9b`
- **source:** onboarding
- **slug:** `b-b-la-corte-dei-pozzi-sannicola`
- **città:** Sannicola
- **indirizzo:** Via Roma, 279, 73017 Sannicola LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-dei-pozzi-sannicola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6071069797660412016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-dei-pozzi-sannicola.it.html

### 9. Tenuta Doxi
- **id:** `dd2590b8-c6f3-41e2-b4a2-b3ad5da6e0af`
- **source:** onboarding
- **slug:** `tenuta-doxi-sannicola`
- **città:** Sannicola
- **indirizzo:** SP194, 73017 Sannicola LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-doxi-sannicola
- **sito:** https://www.tenutadoxi.com/
- **Google Maps:** https://maps.google.com/?cid=14837970287838219502&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-doxi-sannicola.it.html

### 10. affittacamere Le camere del Corso
- **id:** `55b0d531-5a34-4f1a-b57b-b2144f796de4`
- **source:** onboarding
- **slug:** `affittacamere-le-camere-del-corso-sanremo`
- **città:** Sanremo
- **indirizzo:** Corso G. Garibaldi, 138, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-camere-del-corso-sanremo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6937986878107307309&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-camere-del-corso-sanremo.it.html

### 11. Andres GuestHouse Sanremo
- **id:** `8dabba74-7f2b-4560-8320-cf6df33c0036`
- **source:** onboarding
- **slug:** `andres-guesthouse-sanremo-sanremo`
- **città:** Sanremo
- **indirizzo:** Via Piave, 9, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/andres-guesthouse-sanremo-sanremo
- **sito:** http://www.andresguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=2597437900260978796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/andres-guesthouse-sanremo-sanremo.it.html

### 12. B&B Ariadamare
- **id:** `69ec452a-ec06-4122-9789-f05fd8027fcd`
- **source:** onboarding
- **slug:** `b-b-ariadamare-sanremo`
- **città:** Sanremo
- **indirizzo:** Via del Fonti, 10 D, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ariadamare-sanremo
- **sito:** https://www.ariadamarebb.it/
- **Google Maps:** https://maps.google.com/?cid=8309737803932824841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ariadamare-sanremo.it.html

### 13. B&B Ca' de Rossana
- **id:** `c9975efb-1ec2-4814-bdfc-8ff04d5f53ab`
- **source:** onboarding
- **slug:** `b-b-ca-de-rossana-sanremo`
- **città:** Sanremo
- **indirizzo:** Via Padre Semeria, 490, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-de-rossana-sanremo
- **sito:** http://www.caderossana.com/
- **Google Maps:** https://maps.google.com/?cid=10433969043535658746&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-de-rossana-sanremo.it.html

### 14. Hotel Ariston Montecarlo
- **id:** `a0a55b63-484a-452a-b590-3b3c098968a3`
- **source:** onboarding
- **slug:** `hotel-ariston-montecarlo-sanremo`
- **città:** Sanremo
- **indirizzo:** Corso Giuseppe Mazzini, 507, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariston-montecarlo-sanremo
- **sito:** https://www.hotelaristonmontecarlo.it/
- **Google Maps:** https://maps.google.com/?cid=12727721636720853463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariston-montecarlo-sanremo.it.html

### 15. Hotel Corso
- **id:** `c10169cc-f151-4dd2-9a41-f559331d502c`
- **source:** onboarding
- **slug:** `hotel-corso-sanremo`
- **città:** Sanremo
- **indirizzo:** Corso Felice Cavallotti, 194, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corso-sanremo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12677822237659851871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corso-sanremo.it.html

### 16. Hotel Sanremo
- **id:** `8e46e28e-a6d5-49aa-9fcc-9d620ed7ad8b`
- **source:** onboarding
- **slug:** `hotel-sanremo-sanremo`
- **città:** Sanremo
- **indirizzo:** Corso Augusto Mombello, 50, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sanremo-sanremo
- **sito:** http://hotel-sanremo.net/
- **Google Maps:** https://maps.google.com/?cid=9927442423742289052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sanremo-sanremo.it.html

### 17. Hotel Villa La Brise
- **id:** `8abf0f4a-8908-44b0-944a-80121abfc6a2`
- **source:** onboarding
- **slug:** `hotel-villa-la-brise-sanremo`
- **città:** Sanremo
- **indirizzo:** Corso Giuseppe Mazzini, 199, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-la-brise-sanremo
- **sito:** http://hotellabrise.it/
- **Google Maps:** https://maps.google.com/?cid=8252828228929344688&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-la-brise-sanremo.it.html

### 18. Sakura Inn Sanremo
- **id:** `26823828-ea49-4579-9c5b-b47746d604cf`
- **source:** onboarding
- **slug:** `sakura-inn-sanremo-sanremo`
- **città:** Sanremo
- **indirizzo:** Via Camillo Benso di Cavour, 19, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sakura-inn-sanremo-sanremo
- **sito:** http://www.sakurasanremo.it/
- **Google Maps:** https://maps.google.com/?cid=16610042656243861980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sakura-inn-sanremo-sanremo.it.html

### 19. Via Mameli 5 Inn
- **id:** `a1b87335-928e-4a14-952b-38e3193565f3`
- **source:** onboarding
- **slug:** `via-mameli-5-inn-sanremo`
- **città:** Sanremo
- **indirizzo:** Via Goffredo Mameli, 5, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-mameli-5-inn-sanremo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4222175821655783898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-mameli-5-inn-sanremo.it.html

### 20. Via Palazzo 66 Sanremo Inn GuestHouse
- **id:** `56a3280a-1a2f-4ff6-99f0-a468c4c8c3b2`
- **source:** onboarding
- **slug:** `via-palazzo-66-sanremo-inn-guesthouse-sanremo`
- **città:** Sanremo
- **indirizzo:** Via Palazzo, 66, 18038 Sanremo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-palazzo-66-sanremo-inn-guesthouse-sanremo
- **sito:** http://www.viapalazzosanremo.it/
- **Google Maps:** https://maps.google.com/?cid=345006150352491797&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-palazzo-66-sanremo-inn-guesthouse-sanremo.it.html

### 21. Agriturismo Podere Violino
- **id:** `cf9dbef2-4617-4832-ab03-df38781be3af`
- **source:** onboarding
- **slug:** `agriturismo-podere-violino-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via del Tevere, 1150, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-violino-borgo-pace
- **sito:** http://www.podereviolino.it/
- **Google Maps:** https://maps.google.com/?cid=9571131285018624062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-violino-borgo-pace.it.html

### 22. Al Podere Del Nonno Romolo
- **id:** `f24907b0-8bee-44c1-9f75-9f65dbdaf637`
- **source:** onboarding
- **slug:** `al-podere-del-nonno-romolo-sansepolcro`
- **città:** Sansepolcro
- **indirizzo:** Via Case Al Vento, 65, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-podere-del-nonno-romolo-sansepolcro
- **sito:** https://www.facebook.com/p/Agriturismo-Al-Podere-del-Nonno-Romolo-100057200479394/
- **Google Maps:** https://maps.google.com/?cid=8911822680211558487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-podere-del-nonno-romolo-sansepolcro.it.html

### 23. Albergo Fiorentino
- **id:** `a73ca084-1839-4bb8-a5c2-030e5f5a7263`
- **source:** onboarding
- **slug:** `albergo-fiorentino-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via Luca Pacioli, 56, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-fiorentino-borgo-pace
- **sito:** https://rentit.cyou/albergo-fiorentino-kim04f
- **Google Maps:** https://maps.google.com/?cid=6491194502214786481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-fiorentino-borgo-pace.it.html

### 24. Albergo Ristorante Taverna
- **id:** `ea1580c7-17c4-4cbf-9c55-47dfb428c154`
- **source:** onboarding
- **slug:** `albergo-ristorante-taverna-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via Anconetana, 27, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-taverna-borgo-pace
- **sito:** https://www.albergotaverna.com/
- **Google Maps:** https://maps.google.com/?cid=9728369790694492650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-taverna-borgo-pace.it.html

### 25. B&B DolceRosa
- **id:** `31112f68-2a13-4608-bb81-998836101fbf`
- **source:** onboarding
- **slug:** `b-b-dolcerosa-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via Niccolo' Aggiunti, 74, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolcerosa-borgo-pace
- **sito:** http://dolce-rosa-centro.com.es/
- **Google Maps:** https://maps.google.com/?cid=5158139510729775726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolcerosa-borgo-pace.it.html

### 26. Borgo Palace Hotel
- **id:** `ed61605b-d1f3-4cab-89a8-4fba546bb03c`
- **source:** onboarding
- **slug:** `borgo-palace-hotel-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via Senese Aretina, 80, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-palace-hotel-borgo-pace
- **sito:** http://www.borgopalace.it/
- **Google Maps:** https://maps.google.com/?cid=4763855122342445210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-palace-hotel-borgo-pace.it.html

### 27. Enoteca & Locanda Guidi
- **id:** `e0d69ae2-6a37-4784-8f69-8eeb995b6607`
- **source:** onboarding
- **slug:** `enoteca-locanda-guidi-borgo-pace`
- **città:** Sansepolcro
- **indirizzo:** Via Luca Pacioli, 44, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/enoteca-locanda-guidi-borgo-pace
- **sito:** http://www.locandaguidi.it/
- **Google Maps:** https://maps.google.com/?cid=11145637926879257815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/enoteca-locanda-guidi-borgo-pace.it.html

### 28. Relais Palazzo Di Luglio
- **id:** `32e04708-c6aa-4418-b5ce-da051fa1876b`
- **source:** onboarding
- **slug:** `relais-palazzo-di-luglio-sansepolcro`
- **città:** Sansepolcro
- **indirizzo:** Via Marecchiese, Frazione Cignano, 35, 52037 Sansepolcro AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-palazzo-di-luglio-sansepolcro
- **sito:** http://www.relaispalazzodiluglio.com/
- **Google Maps:** https://maps.google.com/?cid=17242823198880487302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-palazzo-di-luglio-sansepolcro.it.html

### 29. B&B Molino Del Gobbo
- **id:** `bd5ecece-2540-42df-809b-e686b68f59c8`
- **source:** onboarding
- **slug:** `b-b-molino-del-gobbo-carpegna`
- **città:** Sant'Agata Feltria
- **indirizzo:** Località Campomarzio, 1, 47866 Sant'Agata Feltria RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-molino-del-gobbo-carpegna
- **sito:** http://www.molinodelgobbo.com/
- **Google Maps:** https://maps.google.com/?cid=6244575916796476199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-molino-del-gobbo-carpegna.it.html

### 30. Falcon Hotel
- **id:** `a1287951-0b17-4e73-9f7e-7f6f9be62fc2`
- **source:** onboarding
- **slug:** `falcon-hotel-carpegna`
- **città:** Sant'Agata Feltria
- **indirizzo:** Via S. Girolamo, 30, 47866 Sant'Agata Feltria RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/falcon-hotel-carpegna
- **sito:** http://www.falconhotel.it/
- **Google Maps:** https://maps.google.com/?cid=6137200330300485867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/falcon-hotel-carpegna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 620 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Cascina Bassanella
- **id:** `5af9c3f8-a193-4e9d-8cf0-607032f56a80`
- **source:** onboarding
- **slug:** `cascina-bassanella-treviglio`
- **città:** Treviglio
- **indirizzo:** Via Castolda, 88, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-bassanella-treviglio
- **sito:** http://www.bassanella.it/
- **Google Maps:** https://maps.google.com/?cid=4232377271207987444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-bassanella-treviglio.it.html

### 2. Da Filippo - B&B a Treviglio
- **id:** `67dac24c-422c-4c28-b6a5-ff0683884bfd`
- **source:** onboarding
- **slug:** `da-filippo-b-b-a-treviglio-treviglio`
- **città:** Treviglio
- **indirizzo:** Viale Francesco Cassani, 31, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-filippo-b-b-a-treviglio-treviglio
- **sito:** https://dafilippo.it/
- **Google Maps:** https://maps.google.com/?cid=954098133738921635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-filippo-b-b-a-treviglio-treviglio.it.html

### 3. Home4you Treviglio
- **id:** `88794a7b-5d94-43e3-885b-f9cfb0cc6d2d`
- **source:** onboarding
- **slug:** `home4you-treviglio-treviglio`
- **città:** Treviglio
- **indirizzo:** Via Milano, 65, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/home4you-treviglio-treviglio
- **sito:** https://home4you.it/
- **Google Maps:** https://maps.google.com/?cid=18369685622856945720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/home4you-treviglio-treviglio.it.html

### 4. Hotel Meublè Atlantic
- **id:** `2cc70390-e86e-4672-9006-562f343f911e`
- **source:** onboarding
- **slug:** `hotel-meuble-atlantic-treviglio`
- **città:** Treviglio
- **indirizzo:** Via Canonica, 1, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-meuble-atlantic-treviglio
- **sito:** https://s-hotels.it/s-hotel-atlantic/
- **Google Maps:** https://maps.google.com/?cid=14586850793547823706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-meuble-atlantic-treviglio.it.html

### 5. Hotel Treviglio
- **id:** `31ce4dfa-d6ca-4c26-9b35-30074e75bb14`
- **source:** onboarding
- **slug:** `hotel-treviglio-treviglio`
- **città:** Treviglio
- **indirizzo:** P.le Giuseppe Verdi, 7, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-treviglio-treviglio
- **sito:** https://hoteltreviglio.it/
- **Google Maps:** https://maps.google.com/?cid=15345874768501680237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-treviglio-treviglio.it.html

### 6. La Residenza del Viale - Affittacamere
- **id:** `ac2560e5-c5c3-4f97-8335-71ad3b805399`
- **source:** onboarding
- **slug:** `la-residenza-del-viale-affittacamere-treviglio`
- **città:** Treviglio
- **indirizzo:** Viale Ortigara, 7 a, 24047 Treviglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-residenza-del-viale-affittacamere-treviglio
- **sito:** https://laresidenzadelviale.it/
- **Google Maps:** https://maps.google.com/?cid=1938756825594547694&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-residenza-del-viale-affittacamere-treviglio.it.html

### 7. Eco Hotel Residence il Casale
- **id:** `8c204e7a-40f6-4bc6-b0cb-306b844f2955`
- **source:** onboarding
- **slug:** `eco-hotel-residence-il-casale-trevignano-romano`
- **città:** Trevignano Romano
- **indirizzo:** Via Dell'Acquarella, 11, 00069 Trevignano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eco-hotel-residence-il-casale-trevignano-romano
- **sito:** http://www.hotel-ilcasale.it/
- **Google Maps:** https://maps.google.com/?cid=5106430104406172759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eco-hotel-residence-il-casale-trevignano-romano.it.html

### 8. Hotel Borgo Vista Lago
- **id:** `9006e2ce-021c-4833-b88a-81038af1dbb3`
- **source:** onboarding
- **slug:** `hotel-borgo-vista-lago-trevignano-romano`
- **città:** Trevignano Romano
- **indirizzo:** Viale Giuseppe Garibaldi, 61, 00069 Trevignano Romano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-vista-lago-trevignano-romano
- **sito:** https://www.borgovistalago.it/
- **Google Maps:** https://maps.google.com/?cid=10900220713928798759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-vista-lago-trevignano-romano.it.html

### 9. b&b CASCINA SORTINA - bed and breakfast in Monferrato - Treville (AL)
- **id:** `9d4a8907-f10b-48a3-a121-f22d18ff16f8`
- **source:** onboarding
- **slug:** `b-b-cascina-sortina-bed-and-breakfast-in-monferr-treville`
- **città:** Treville
- **indirizzo:** Cascina Sortina, 1, 15030 Treville AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-sortina-bed-and-breakfast-in-monferr-treville
- **sito:** https://www.cascinasortina.it/
- **Google Maps:** https://maps.google.com/?cid=13614223728332147361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-sortina-bed-and-breakfast-in-monferr-treville.it.html

### 10. Art & Hotel
- **id:** `ecfc5d29-e642-48cb-aaae-ae7d8f8e06aa`
- **source:** onboarding
- **slug:** `art-hotel-treviolo`
- **città:** Treviolo
- **indirizzo:** Via dei Compagnoni, 31, 24048 Treviolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-treviolo
- **sito:** http://www.hotel-maxim.it/
- **Google Maps:** https://maps.google.com/?cid=2762521764980051166&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-treviolo.it.html

### 11. Ai Bastioni Boutique Hotel
- **id:** `732ea9d1-f123-4f2e-869e-3dde89249350`
- **source:** onboarding
- **slug:** `ai-bastioni-boutique-hotel-treviso`
- **città:** Treviso
- **indirizzo:** Viale Fratelli Bandiera, 18, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-bastioni-boutique-hotel-treviso
- **sito:** http://www.aibastioni.it/
- **Google Maps:** https://maps.google.com/?cid=13884841468842395740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-bastioni-boutique-hotel-treviso.it.html

### 12. Antica Dimora Stucky
- **id:** `4aab0ae8-60ce-4cad-a761-38500e795f8a`
- **source:** onboarding
- **slug:** `antica-dimora-stucky-treviso`
- **città:** Treviso
- **indirizzo:** Via Sant'Antonino, 335, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-stucky-treviso
- **sito:** http://anticadimorastucky.com/
- **Google Maps:** https://maps.google.com/?cid=8776846415397262066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-stucky-treviso.it.html

### 13. B&B Al Parco Storga
- **id:** `6be1c37c-a0a1-484b-b348-bbd60fb8280a`
- **source:** onboarding
- **slug:** `b-b-al-parco-storga-treviso`
- **città:** Treviso
- **indirizzo:** Via M. Gandino, 38, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-parco-storga-treviso
- **sito:** https://www.booking.com/hotel/it/al-parco-storga.it.html?aid=334359
- **Google Maps:** https://maps.google.com/?cid=6255777790903693569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-parco-storga-treviso.it.html

### 14. B&B Al sogno di Laura
- **id:** `7026cd01-56ab-4f7f-ae52-a49f4c6831ae`
- **source:** onboarding
- **slug:** `b-b-al-sogno-di-laura-treviso`
- **città:** Treviso
- **indirizzo:** Via Arrigo Boito, 13, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-sogno-di-laura-treviso
- **sito:** https://beb.it/alsognodilaura
- **Google Maps:** https://maps.google.com/?cid=11865501771772200459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-sogno-di-laura-treviso.it.html

### 15. B&B HOTEL Treviso
- **id:** `2ff107e9-3e0c-4bad-8519-c07ae6c325cb`
- **source:** onboarding
- **slug:** `b-b-hotel-treviso-treviso`
- **città:** Treviso
- **indirizzo:** Via Gabriele D'Annunzio, 35, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-treviso-treviso
- **sito:** https://www.hotel-bb.com/it/hotel/treviso?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=6937824111105031740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-treviso-treviso.it.html

### 16. B&B HOTEL Treviso Al Fogher
- **id:** `e4d9ffbd-bf02-433a-9571-55e1f24dfe08`
- **source:** onboarding
- **slug:** `b-b-hotel-treviso-al-fogher-treviso`
- **città:** Treviso
- **indirizzo:** Viale della Repubblica, 10, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-treviso-al-fogher-treviso
- **sito:** https://www.hotel-bb.com/it/hotel/treviso-al-fogher?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=12063897694688680679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-treviso-al-fogher-treviso.it.html

### 17. B&B Madam
- **id:** `dcebae97-3816-4c9d-a581-4dffcf52b6e0`
- **source:** onboarding
- **slug:** `b-b-madam-treviso`
- **città:** Treviso
- **indirizzo:** Via Risorgimento, 12, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-madam-treviso
- **sito:** http://www.madamupstairs.com/
- **Google Maps:** https://maps.google.com/?cid=11796263636124478824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-madam-treviso.it.html

### 18. Bed & Breakfast Via Barbano
- **id:** `2937bf0e-75e4-4d41-bb60-b544312aba20`
- **source:** onboarding
- **slug:** `bed-breakfast-via-barbano-treviso`
- **città:** Treviso
- **indirizzo:** Via Barbano da Treviso, 22, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-via-barbano-treviso
- **sito:** https://www.viabarbano.it/
- **Google Maps:** https://maps.google.com/?cid=5138623371325609729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-via-barbano-treviso.it.html

### 19. Big Brother B&B
- **id:** `7d7041b0-c384-4606-aa3d-32a4347721d5`
- **source:** onboarding
- **slug:** `big-brother-b-b-treviso`
- **città:** Treviso
- **indirizzo:** Viale Brigata Treviso, 24, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/big-brother-b-b-treviso
- **sito:** https://realtimestay.eu/bnb-big-brother-treviso
- **Google Maps:** https://maps.google.com/?cid=4855191702697217074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/big-brother-b-b-treviso.it.html

### 20. Borgo Antico
- **id:** `f2e47907-0350-43ee-adba-7caa932a49b3`
- **source:** onboarding
- **slug:** `borgo-antico-treviso`
- **città:** Treviso
- **indirizzo:** Str. Feltrina, 54, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-antico-treviso
- **sito:** http://www.borgoantico.info/
- **Google Maps:** https://maps.google.com/?cid=5656019456034295040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-antico-treviso.it.html

### 21. Civico 26
- **id:** `85af8e81-251d-4233-b91c-5217965d5388`
- **source:** onboarding
- **slug:** `civico-26-treviso`
- **città:** Treviso
- **indirizzo:** V. Nascimben, 26, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-26-treviso
- **sito:** https://www.civico26.com/
- **Google Maps:** https://maps.google.com/?cid=12380354530553845007&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-26-treviso.it.html

### 22. Dafne Bnb
- **id:** `71916834-b41c-420c-b983-bcb17d6f7261`
- **source:** onboarding
- **slug:** `dafne-bnb-treviso`
- **città:** Treviso
- **indirizzo:** Via G. Zompini, 4, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dafne-bnb-treviso
- **sito:** https://www.facebook.com/Dafne.Bnb.Treviso
- **Google Maps:** https://maps.google.com/?cid=2489060272611025782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dafne-bnb-treviso.it.html

### 23. Hotel al Giardino
- **id:** `ee4a22c0-5724-43f9-bb05-86cd7d7454bd`
- **source:** onboarding
- **slug:** `hotel-al-giardino-treviso`
- **città:** Treviso
- **indirizzo:** Via Sant'Antonino, 300a, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-giardino-treviso
- **sito:** https://www.hotelalgiardino.it/
- **Google Maps:** https://maps.google.com/?cid=13401860840226873652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-giardino-treviso.it.html

### 24. Hotel Ala
- **id:** `c5b88d8c-ace6-4f6d-81ec-98526d0a3d3b`
- **source:** onboarding
- **slug:** `hotel-ala-treviso`
- **città:** Treviso
- **indirizzo:** Via Antonio Scarpa, 20, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ala-treviso
- **sito:** https://www.alahotel.it/
- **Google Maps:** https://maps.google.com/?cid=8378110095377334333&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ala-treviso.it.html

### 25. Hotel Aurora
- **id:** `5cc844c7-7434-4f6e-90a7-ea57aca5e08b`
- **source:** onboarding
- **slug:** `hotel-aurora-treviso`
- **città:** Treviso
- **indirizzo:** Piazzale dell'Ospedale, 23, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-treviso
- **sito:** http://www.hotelauroratreviso.com/
- **Google Maps:** https://maps.google.com/?cid=16702912476497077231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-treviso.it.html

### 26. Hotel Continental
- **id:** `3915a656-0a55-43b8-9dd3-be0c2952bcdd`
- **source:** onboarding
- **slug:** `hotel-continental-treviso`
- **città:** Treviso
- **indirizzo:** Via Roma, 16, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-treviso
- **sito:** http://www.hcontinental.it/
- **Google Maps:** https://maps.google.com/?cid=1522219860514653959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-treviso.it.html

### 27. Hotel Rovere
- **id:** `5d84937f-183a-497f-9e9b-ed29624efb7e`
- **source:** onboarding
- **slug:** `hotel-rovere-treviso`
- **città:** Treviso
- **indirizzo:** Viale G. G. Felissent, 17, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rovere-treviso
- **sito:** https://www.hotelrovere.it/
- **Google Maps:** https://maps.google.com/?cid=1403041812251136236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rovere-treviso.it.html

### 28. Hotel Tre Santi
- **id:** `d9256f9e-41be-422f-be27-41f18a427fcd`
- **source:** onboarding
- **slug:** `hotel-tre-santi-treviso`
- **città:** Treviso
- **indirizzo:** Via Postumia, 25, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tre-santi-treviso
- **sito:** https://tresanti.hoteldirect.it/
- **Google Maps:** https://maps.google.com/?cid=1042492653846325242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tre-santi-treviso.it.html

### 29. Locanda San Tomaso
- **id:** `bb0e8c2f-fcf1-4b45-bf30-a652cb37c321`
- **source:** onboarding
- **slug:** `locanda-san-tomaso-treviso`
- **città:** Treviso
- **indirizzo:** Viale B. Burchiellati, 5, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-san-tomaso-treviso
- **sito:** http://www.locandasantomaso.it/
- **Google Maps:** https://maps.google.com/?cid=10588750016231194587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-san-tomaso-treviso.it.html

### 30. Locaziona Turistica Il Nido - Villetta a Treviso
- **id:** `23e79f14-2470-4cec-8187-168089833c26`
- **source:** onboarding
- **slug:** `locaziona-turistica-il-nido-villetta-a-treviso-treviso`
- **città:** Treviso
- **indirizzo:** Via Giuseppe e Luigi Olivi, 17, 31100 Treviso TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locaziona-turistica-il-nido-villetta-a-treviso-treviso
- **sito:** http://www.bookingtreviso.com/
- **Google Maps:** https://maps.google.com/?cid=8546619161810100441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locaziona-turistica-il-nido-villetta-a-treviso-treviso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

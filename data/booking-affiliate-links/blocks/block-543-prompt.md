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

## Batch 543 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Dai Minisins
- **id:** `11cfde61-3d74-48fb-8b8d-8861aeed86a5`
- **source:** onboarding
- **slug:** `dai-minisins-reana-del-rojale`
- **città:** Reana del Rojale
- **indirizzo:** Via S. Martino, 37, 33010 Reana del Rojale UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dai-minisins-reana-del-rojale
- **sito:** http://www.minisins.it/
- **Google Maps:** https://maps.google.com/?cid=2426792952488237481&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dai-minisins-reana-del-rojale.it.html

### 2. Villa Scuderi Country House
- **id:** `378c964c-06f0-4216-8cec-8324a4050935`
- **source:** onboarding
- **slug:** `villa-scuderi-country-house-recanati`
- **città:** Recanati
- **indirizzo:** Contrada Saletta, 39, 62019 Recanati MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-scuderi-country-house-recanati
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7836779602722305861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-scuderi-country-house-recanati.it.html

### 3. Hotel Elena
- **id:** `cbdcc692-c89b-4fd4-a384-54ab544db1b7`
- **source:** onboarding
- **slug:** `hotel-elena-recco`
- **città:** Recco
- **indirizzo:** Corso Garibaldi, 5, 16036 Recco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elena-recco
- **sito:** http://www.hotelelena.it/
- **Google Maps:** https://maps.google.com/?cid=11699697417301676023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elena-recco.it.html

### 4. Hotel La Giara
- **id:** `dbe0b505-57ad-45be-ad74-7fa6750c70a7`
- **source:** onboarding
- **slug:** `hotel-la-giara-recco`
- **città:** Recco
- **indirizzo:** Via Cavour, 79, 16036 Recco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-giara-recco
- **sito:** http://www.hotel-lagiara.com/
- **Google Maps:** https://maps.google.com/?cid=14713486971795447366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-giara-recco.it.html

### 5. Il Gufo e la Luna
- **id:** `dbc36039-1517-4b71-8c55-5369c8ed5ab5`
- **source:** onboarding
- **slug:** `il-gufo-e-la-luna-recco`
- **città:** Recco
- **indirizzo:** Via Ponte di Vexina, 74, 16036 Recco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gufo-e-la-luna-recco
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4681374292981053979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gufo-e-la-luna-recco.it.html

### 6. Manuelina Taste Hotel
- **id:** `533ecaa2-dc67-4111-8bb3-dcab4cdd4f49`
- **source:** onboarding
- **slug:** `manuelina-taste-hotel-recco`
- **città:** Recco
- **indirizzo:** Via Roma, 296, 16036 Recco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/manuelina-taste-hotel-recco
- **sito:** https://www.manuelinatastehotel.it/
- **Google Maps:** https://maps.google.com/?cid=10421515013388108321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/manuelina-taste-hotel-recco.it.html

### 7. Villa Carmelina
- **id:** `cbb8d1a1-c412-44a6-9655-e0b658602c49`
- **source:** onboarding
- **slug:** `villa-carmelina-recco`
- **città:** Recco
- **indirizzo:** Via Verzemma, 33, 16036 Recco GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-carmelina-recco
- **sito:** http://www.villacarmelina.com/
- **Google Maps:** https://maps.google.com/?cid=14113947839687130095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-carmelina-recco.it.html

### 8. La Bolgora Guest House
- **id:** `68e612be-2f83-4c5a-b1c6-3daa95e0a078`
- **source:** onboarding
- **slug:** `la-bolgora-guest-house-albano-vercellese`
- **città:** Recetto
- **indirizzo:** Via S. Giuseppe, 3, 28060 Recetto NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bolgora-guest-house-albano-vercellese
- **sito:** http://www.labolgora.it/
- **Google Maps:** https://maps.google.com/?cid=2064941384557772741&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bolgora-guest-house-albano-vercellese.it.html

### 9. Agriturismo Cascina Madonna
- **id:** `5f7d180e-d772-4aea-bbd8-e8d43899878d`
- **source:** onboarding
- **slug:** `agriturismo-cascina-madonna-refrancore`
- **città:** Refrancore
- **indirizzo:** Via Alessandria, 55, 14030 Refrancore AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-madonna-refrancore
- **sito:** http://www.agriturismocascinamadonna.it/
- **Google Maps:** https://maps.google.com/?cid=17945497308008943121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-madonna-refrancore.it.html

### 10. Albergo Hotel Castel Miralago
- **id:** `23219174-5206-4b75-a15a-f571f44af20f`
- **source:** onboarding
- **slug:** `albergo-hotel-castel-miralago-castel-di-iudica`
- **città:** Regalbuto
- **indirizzo:** SS121, KM 60, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-castel-miralago-castel-di-iudica
- **sito:** http://www.hotelcastelmiralago.it/
- **Google Maps:** https://maps.google.com/?cid=17414758084017931324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-castel-miralago-castel-di-iudica.it.html

### 11. Antico Portale
- **id:** `77ffa5ef-3df0-4c3e-bc9d-b644a6e4fe66`
- **source:** onboarding
- **slug:** `antico-portale-bronte`
- **città:** Regalbuto
- **indirizzo:** Via Concezione, 12, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-portale-bronte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11901006280504333902&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-portale-bronte.it.html

### 12. B&B Priscilla Di Concetta Marletta
- **id:** `b55c236f-c944-4e36-bd03-fef9b0500b55`
- **source:** onboarding
- **slug:** `b-b-priscilla-di-concetta-marletta-regalbuto`
- **città:** Regalbuto
- **indirizzo:** Via Gian Filippo Ingrassia, 115, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-priscilla-di-concetta-marletta-regalbuto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=130820705006273186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-priscilla-di-concetta-marletta-regalbuto.it.html

### 13. Bed & Breakfast Via Venezia
- **id:** `70cd938b-5794-4a82-a605-fd0dca6ed92e`
- **source:** onboarding
- **slug:** `bed-breakfast-via-venezia-regalbuto`
- **città:** Regalbuto
- **indirizzo:** Via Venezia, 10, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-via-venezia-regalbuto
- **sito:** http://bed-breakfast-via-venezia.com.es/
- **Google Maps:** https://maps.google.com/?cid=8976686255556506873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-via-venezia-regalbuto.it.html

### 14. bed and breakfast la volpe rossa
- **id:** `2fda98a6-fa46-4faa-99ff-70d3135076dc`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-volpe-rossa-regalbuto`
- **città:** Regalbuto
- **indirizzo:** Vico Giuseppe di Gregorio, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-volpe-rossa-regalbuto
- **sito:** https://bed-and-breakfast-la-volpe-rossa.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=8076585791416867621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-volpe-rossa-regalbuto.it.html

### 15. La Dolce Vita Regalbuto
- **id:** `88a667cc-7a10-4495-bcac-f9dadd836ba8`
- **source:** onboarding
- **slug:** `la-dolce-vita-regalbuto-capizzi`
- **città:** Regalbuto
- **indirizzo:** Contrada Piano Arena, 94017 Regalbuto EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dolce-vita-regalbuto-capizzi
- **sito:** https://www.ladolcevitaregalbuto.com/
- **Google Maps:** https://maps.google.com/?cid=16439817499085923912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dolce-vita-regalbuto-capizzi.it.html

### 16. Affittacamere Santa Caterina
- **id:** `54993bd4-8167-408f-9ce2-640bbab8c84b`
- **source:** onboarding
- **slug:** `affittacamere-santa-caterina-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Santa Caterina d'Alessandria, 187, 89122 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-santa-caterina-reggio-calabria
- **sito:** http://www.bb-santacaterina.it/
- **Google Maps:** https://maps.google.com/?cid=5429751192080067714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-santa-caterina-reggio-calabria.it.html

### 17. B&B A due passi dal mare
- **id:** `760cb86e-828c-4847-88c4-b0d7f8cdd091`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-dal-mare-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Lungomare Catona 83, 89135 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-dal-mare-reggio-calabria
- **sito:** http://www.aduepassidalmare-bb.it/
- **Google Maps:** https://maps.google.com/?cid=4833688190224167696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-dal-mare-reggio-calabria.it.html

### 18. B&B Emmanuel
- **id:** `b4a8ef0f-8036-494e-9d19-646a5972e50a`
- **source:** onboarding
- **slug:** `b-b-emmanuel-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Traversa Iv Maldariti, 29b, 89131 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-emmanuel-reggio-calabria
- **sito:** http://www.emmanuelbeb.com/
- **Google Maps:** https://maps.google.com/?cid=16912952701491627385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-emmanuel-reggio-calabria.it.html

### 19. B&B Il Gabbiano
- **id:** `c3be72ca-46a6-40f4-8666-eba604a3d55a`
- **source:** onboarding
- **slug:** `b-b-il-gabbiano-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Traversa Quarta, Via Maldariti, 29, 89131 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-gabbiano-reggio-calabria
- **sito:** https://www.ilgabbianobb.it/
- **Google Maps:** https://maps.google.com/?cid=8717694295497477340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-gabbiano-reggio-calabria.it.html

### 20. B&B La Pineta
- **id:** `fa5f8436-34cc-4361-a126-3207c2a77d84`
- **source:** onboarding
- **slug:** `b-b-la-pineta-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Viale Genoese Zerbi, 13a, 89127 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pineta-reggio-calabria
- **sito:** https://bandblapinetareggiocalabria.top/
- **Google Maps:** https://maps.google.com/?cid=14154095609700972136&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pineta-reggio-calabria.it.html

### 21. C'ENTRO Hotel
- **id:** `5080d554-78d8-4f78-a533-070fdd556fca`
- **source:** onboarding
- **slug:** `c-entro-hotel-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via San Paolo, 1, 89125 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/c-entro-hotel-reggio-calabria
- **sito:** https://hotel-centro.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=14038195778698598861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/c-entro-hotel-reggio-calabria.it.html

### 22. Correttori House
- **id:** `1cd8f1b6-ec6d-4e91-9a2f-b6923cc0e8e3`
- **source:** hotel
- **slug:** `correttori-house-reggio-di-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via dei Correttori 8
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/correttori-house-reggio-di-calabria
- **sito:** —
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Correttori%20House%2038.10682%2015.64335
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/correttori-house-reggio-di-calabria.it.html

### 23. Garibaldi rooms
- **id:** `142be37a-7cb5-4485-a0fe-9198d0511980`
- **source:** hotel
- **slug:** `garibaldi-rooms-reggio-calabria-2`
- **città:** Reggio Calabria
- **indirizzo:** Via Caprera, 20, 89127 Reggio di Calabria RC, Italy
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garibaldi-rooms-reggio-calabria-2
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11059057883830110267&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garibaldi-rooms-reggio-calabria-2.it.html

### 24. Grand Hotel Excelsior
- **id:** `e7a2bbe8-1da5-48c8-9499-f112056f7034`
- **source:** onboarding
- **slug:** `grand-hotel-excelsior-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Vittorio Veneto, 66, 89123 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-excelsior-reggio-calabria
- **sito:** https://www.grandhotelexcelsiorrc.it/
- **Google Maps:** https://maps.google.com/?cid=10598043829626220890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-excelsior-reggio-calabria.it.html

### 25. Hotel Albanuova
- **id:** `d8806fe4-404b-400b-898d-90f4f09d6718`
- **source:** onboarding
- **slug:** `hotel-albanuova-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Marsala, 20, 89127 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albanuova-reggio-calabria
- **sito:** http://www.albanuovahotel.it/
- **Google Maps:** https://maps.google.com/?cid=18285367957399164527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albanuova-reggio-calabria.it.html

### 26. Hotel Continental
- **id:** `7cc55017-a4fe-4a02-a4b4-290e704afa10`
- **source:** onboarding
- **slug:** `hotel-continental-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Vincenzo Florio, 10, 89123 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-continental-reggio-calabria
- **sito:** http://www.hotelcontinentalrc.it/
- **Google Maps:** https://maps.google.com/?cid=12198942801376816756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-continental-reggio-calabria.it.html

### 27. Hotel Eubea
- **id:** `5b2e98b3-8965-4efb-8c02-21edc2b469fb`
- **source:** onboarding
- **slug:** `hotel-eubea-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Gaeta, 9, 89127 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eubea-reggio-calabria
- **sito:** https://www.hoteleubea.it/
- **Google Maps:** https://maps.google.com/?cid=1653203426577282598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eubea-reggio-calabria.it.html

### 28. Hotel Palace Masoanri’s
- **id:** `53d1e347-a237-4ad6-92a8-2a98a5a8084c`
- **source:** onboarding
- **slug:** `hotel-palace-masoanri-s-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Vittorio Veneto, 95, 89123 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-masoanri-s-reggio-calabria
- **sito:** https://www.hotelpalacemasoanri.it/
- **Google Maps:** https://maps.google.com/?cid=16757322306480398865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-masoanri-s-reggio-calabria.it.html

### 29. La Casa Dei Sogni
- **id:** `9ebb8d70-b9b2-401a-adf9-1984ed060f76`
- **source:** onboarding
- **slug:** `la-casa-dei-sogni-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Nazionale, 150 Gallico, 89135 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-sogni-reggio-calabria
- **sito:** http://www.lacasadeisognibbrc.com/
- **Google Maps:** https://maps.google.com/?cid=7469537960566110567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-sogni-reggio-calabria.it.html

### 30. Le Mirage Boutique II
- **id:** `296922b8-0b40-4a5f-8859-74354c93d839`
- **source:** onboarding
- **slug:** `le-mirage-boutique-ii-reggio-calabria`
- **città:** Reggio Calabria
- **indirizzo:** Via Cavour, 1, 89127 Reggio Calabria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-mirage-boutique-ii-reggio-calabria
- **sito:** http://lemirageboutiquebb.beddy.io/#/(beddy:home)
- **Google Maps:** https://maps.google.com/?cid=9459355125092837585&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-mirage-boutique-ii-reggio-calabria.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

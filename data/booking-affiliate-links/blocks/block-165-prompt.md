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

## Batch 165 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B in Fattoria
- **id:** `8394baa4-c6bb-451b-a5cc-e5f3e9500676`
- **source:** onboarding
- **slug:** `b-b-in-fattoria-berzo-san-fermo`
- **città:** Berzo San Fermo
- **indirizzo:** Via Bescasolo, 27, 24060 Berzo San Fermo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-in-fattoria-berzo-san-fermo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8747608225956353906&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-in-fattoria-berzo-san-fermo.it.html

### 2. Villa Federica
- **id:** `82d5942e-bbd1-4924-baeb-bbff657d9404`
- **source:** onboarding
- **slug:** `villa-federica-besana-in-brianza`
- **città:** Besana in Brianza
- **indirizzo:** Viale J. e R. Kennedy, 84, 20842 Valle Guidino MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-federica-besana-in-brianza
- **sito:** http://www.villafederica.it/
- **Google Maps:** https://maps.google.com/?cid=16808686284665676041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-federica-besana-in-brianza.it.html

### 3. B&b Il Pioppo Antico
- **id:** `37597c52-19a5-4931-a31d-b8fc8b83519e`
- **source:** onboarding
- **slug:** `b-b-il-pioppo-antico-besano`
- **città:** Besano
- **indirizzo:** Via dei Tigli, 4, 21059 Viggiù VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-pioppo-antico-besano
- **sito:** https://bb-il-pioppo-antico.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=12610306390042862580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-pioppo-antico-besano.it.html

### 4. L’Helleboro
- **id:** `9ed8f04e-c1fc-44d9-880c-1e1220143558`
- **source:** onboarding
- **slug:** `l-helleboro-besano`
- **città:** Besano
- **indirizzo:** Via S. Elia, 88, 21059 Viggiu' VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-helleboro-besano
- **sito:** https://lhelleboro.italiatips.top/
- **Google Maps:** https://maps.google.com/?cid=9413719120194698173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-helleboro-besano.it.html

### 5. B&B Magnolia
- **id:** `9cfe4e7d-3ece-40c7-b3b2-b9a226b2ddfc`
- **source:** onboarding
- **slug:** `b-b-magnolia-besate`
- **città:** Besate
- **indirizzo:** Via De Capitani, 35/2, 20080 Besate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-magnolia-besate
- **sito:** http://www.bbmagnolia.net/
- **Google Maps:** https://maps.google.com/?cid=4769970734708128157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-magnolia-besate.it.html

### 6. Cascina Caremma
- **id:** `185a1116-aae2-4d87-bf6c-b400a3022485`
- **source:** onboarding
- **slug:** `cascina-caremma-besate`
- **città:** Besate
- **indirizzo:** Via Cascina Caremma, 2, 20080 Besate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-caremma-besate
- **sito:** https://www.caremma.com/
- **Google Maps:** https://maps.google.com/?cid=2790251530295473278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-caremma-besate.it.html

### 7. Agritur Maso Nello
- **id:** `0f581130-0d52-43f6-9f9f-633ebce0fc35`
- **source:** onboarding
- **slug:** `agritur-maso-nello-besenello`
- **città:** Besenello
- **indirizzo:** Via Pineta, 3 - loc. Maso Nello Faedo, 38098 S. Michele a/A TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agritur-maso-nello-besenello
- **sito:** http://www.masonello.it/
- **Google Maps:** https://maps.google.com/?cid=6070531332427677270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agritur-maso-nello-besenello.it.html

### 8. Agriturismo Ruatti
- **id:** `4684f55c-dce0-4be3-8947-fcb891b0b76f`
- **source:** onboarding
- **slug:** `agriturismo-ruatti-besenello`
- **città:** Besenello
- **indirizzo:** Frazione Pracorno, 95, 38020 Pracorno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ruatti-besenello
- **sito:** https://www.agriturruatti.it/
- **Google Maps:** https://maps.google.com/?cid=13629178517941221145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ruatti-besenello.it.html

### 9. B&B BlueMind
- **id:** `5196a717-2db9-4716-8ee2-219c512dc6c4`
- **source:** onboarding
- **slug:** `b-b-bluemind-besenello`
- **città:** Besenello
- **indirizzo:** via Roma, 45, 38060 Besenello TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bluemind-besenello
- **sito:** http://www.bb-bluemind.com/
- **Google Maps:** https://maps.google.com/?cid=9135501729265765528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bluemind-besenello.it.html

### 10. Garni Anna
- **id:** `5c2c4a23-33a8-4f39-9fa6-e8970e4b2c62`
- **source:** onboarding
- **slug:** `garni-anna-besenello`
- **città:** Besenello
- **indirizzo:** Via De Gasperi, 69, 38060 Besenello TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-anna-besenello
- **sito:** http://www.garnianna.com/
- **Google Maps:** https://maps.google.com/?cid=3968702067278297913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-anna-besenello.it.html

### 11. Agriturismo Le Colombaie
- **id:** `ada0aeee-c108-48ee-8ace-66d5915567ca`
- **source:** onboarding
- **slug:** `agriturismo-le-colombaie-besenzone`
- **città:** Besenzone
- **indirizzo:** Via Bersano, 34, 29010 Besenzone PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-colombaie-besenzone
- **sito:** https://www.lecolombaie.net/
- **Google Maps:** https://maps.google.com/?cid=17545132086817848241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-colombaie-besenzone.it.html

### 12. Hotel & Loisirs "Le Ruote"
- **id:** `e3c943c4-819c-4243-a179-f1e7f708eea3`
- **source:** onboarding
- **slug:** `hotel-loisirs-le-ruote-besenzone`
- **città:** Besenzone
- **indirizzo:** Via Emilia, 204, 29010 Roveleto PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-loisirs-le-ruote-besenzone
- **sito:** http://www.hotelleruote.com
- **Google Maps:** https://maps.google.com/?cid=1195897258251710369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-loisirs-le-ruote-besenzone.it.html

### 13. Hotel Route 9
- **id:** `8564c710-436b-474b-918f-de61d5e42abb`
- **source:** onboarding
- **slug:** `hotel-route-9-besenzone`
- **città:** Besenzone
- **indirizzo:** Via Emilia Parmense , 21 29010, 29010 Fontana Fredda PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-route-9-besenzone
- **sito:** http://www.hotelroute9.it/
- **Google Maps:** https://maps.google.com/?cid=9185836182750187080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-route-9-besenzone.it.html

### 14. La Tavola Rotonda
- **id:** `d3522460-842a-4913-89f3-bc8eb29aa4e6`
- **source:** onboarding
- **slug:** `la-tavola-rotonda-besenzone`
- **città:** Besenzone
- **indirizzo:** Via Piacenza, 35, 29016 Chiavenna Landi PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tavola-rotonda-besenzone
- **sito:** https://latavolarotonda.info/
- **Google Maps:** https://maps.google.com/?cid=8589658101104594299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tavola-rotonda-besenzone.it.html

### 15. Locanda Del Re Guerriero
- **id:** `fa35a078-5fd8-4a45-9b07-16eadcea1273`
- **source:** onboarding
- **slug:** `locanda-del-re-guerriero-besenzone`
- **città:** Besenzone
- **indirizzo:** Via Melchiorre Gioia, 5, 29010 San Pietro In Cerro PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-re-guerriero-besenzone
- **sito:** http://www.locandareguerriero.it/
- **Google Maps:** https://maps.google.com/?cid=1867814234480266287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-re-guerriero-besenzone.it.html

### 16. B&B Quattro Stagioni
- **id:** `95609da6-8d3a-48c1-996e-7273d22bbfc7`
- **source:** onboarding
- **slug:** `b-b-quattro-stagioni-besnate`
- **città:** Besnate
- **indirizzo:** Via Crugnola, 6, 21010 Besnate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quattro-stagioni-besnate
- **sito:** http://www.bbquattrostagioni.it/
- **Google Maps:** https://maps.google.com/?cid=17594516684491038554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quattro-stagioni-besnate.it.html

### 17. B&B Quercia
- **id:** `478af675-6a2f-4bb0-9c1c-2240902e7712`
- **source:** onboarding
- **slug:** `b-b-quercia-besozzo`
- **città:** Besozzo
- **indirizzo:** Via Lago, 49, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-quercia-besozzo
- **sito:** https://www.laquerciabb.com/
- **Google Maps:** https://maps.google.com/?cid=16222250018066753226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-quercia-besozzo.it.html

### 18. B&B Villa Buzzi
- **id:** `0b2a77c8-effc-4d42-a80a-a27254031aa3`
- **source:** onboarding
- **slug:** `b-b-villa-buzzi-besozzo`
- **città:** Besozzo
- **indirizzo:** Via del Pozzo, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-buzzi-besozzo
- **sito:** http://www.bbvillabuzzi.com/
- **Google Maps:** https://maps.google.com/?cid=11619824457589425724&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-buzzi-besozzo.it.html

### 19. Bed and Breakfast "Il bel Giardinetto" Lago Maggiore
- **id:** `ccdda6b0-09e5-4f7b-a867-e010493cec61`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-bel-giardinetto-lago-maggio-besozzo`
- **città:** Besozzo
- **indirizzo:** Via G. Quaglia, 8, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-bel-giardinetto-lago-maggio-besozzo
- **sito:** http://www.ilbelgiardinetto.net/
- **Google Maps:** https://maps.google.com/?cid=15679190182228218273&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-bel-giardinetto-lago-maggio-besozzo.it.html

### 20. Bed and Breakfast Il Sass Lago Maggiore
- **id:** `875c7a7a-280b-440d-9130-fdf03d991749`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-sass-lago-maggiore-besozzo`
- **città:** Besozzo
- **indirizzo:** Via Masserano, 35/c, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-sass-lago-maggiore-besozzo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12592237237848302297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-sass-lago-maggiore-besozzo.it.html

### 21. In Campagna
- **id:** `d327dfe9-1a10-49df-b5cc-d983d748721b`
- **source:** onboarding
- **slug:** `in-campagna-besozzo`
- **città:** Besozzo
- **indirizzo:** Via delle Selve, 19, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-campagna-besozzo
- **sito:** https://beb.it/incampagna
- **Google Maps:** https://maps.google.com/?cid=12160633442975039690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-campagna-besozzo.it.html

### 22. Villa Magnolia Lago Maggiore
- **id:** `896d8d09-563b-46c2-a91e-69d014356e46`
- **source:** onboarding
- **slug:** `villa-magnolia-lago-maggiore-besozzo`
- **città:** Besozzo
- **indirizzo:** Via Sant' Alessandro, 3, 21023 Besozzo VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-magnolia-lago-maggiore-besozzo
- **sito:** https://villa-magnolia.com/
- **Google Maps:** https://maps.google.com/?cid=16636892406549914019&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-magnolia-lago-maggiore-besozzo.it.html

### 23. Il Mirto
- **id:** `48d9981f-a67c-49fc-be91-7ed1c5e247f7`
- **source:** onboarding
- **slug:** `il-mirto-bessude`
- **città:** Bessude
- **indirizzo:** Via Monsignore Giuliano Cabras, 32, 07040 Bessude SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-mirto-bessude
- **sito:** http://ilmirtobessude.com.es/
- **Google Maps:** https://maps.google.com/?cid=18146312015806972932&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-mirto-bessude.it.html

### 24. Agriturismo L'Urteia
- **id:** `950cd7d7-9c01-46ff-a92b-c846eb4708c6`
- **source:** onboarding
- **slug:** `agriturismo-l-urteia-bettola`
- **città:** Bettola
- **indirizzo:** Viale Guglielmo Marconi, 56 Loc, 29029 Vei PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-urteia-bettola
- **sito:** http://www.urteia.it/
- **Google Maps:** https://maps.google.com/?cid=6768271760098943607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-urteia-bettola.it.html

### 25. Agriturismo Poggio d'incanto
- **id:** `b837f6c7-6771-49a3-b98a-4474887d7263`
- **source:** onboarding
- **slug:** `agriturismo-poggio-d-incanto-bardi`
- **città:** Bettola
- **indirizzo:** Strada del Poggio di San Bernardino, 12, 29021 Bettola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-poggio-d-incanto-bardi
- **sito:** http://www.poggiodincanto.it/
- **Google Maps:** https://maps.google.com/?cid=578557481302859601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-poggio-d-incanto-bardi.it.html

### 26. Albergo Ristorante La Vecchia Quercia
- **id:** `1f7eeb35-2895-485c-8432-2d2fa56430ca`
- **source:** onboarding
- **slug:** `albergo-ristorante-la-vecchia-quercia-bettola`
- **città:** Bettola
- **indirizzo:** Via Gino Bianchi, 5, 29021 Bettola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-la-vecchia-quercia-bettola
- **sito:** http://www.albergolavecchiaquercia.com/
- **Google Maps:** https://maps.google.com/?cid=997073920772982199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-la-vecchia-quercia-bettola.it.html

### 27. B&b Boblin blu
- **id:** `87f1de41-25d0-4e31-8d6c-d75f10e126c9`
- **source:** onboarding
- **slug:** `b-b-boblin-blu-bettola`
- **città:** Bettola
- **indirizzo:** Località Maiolo, 46, 29021 Bettola PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-boblin-blu-bettola
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15725134271223180708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-boblin-blu-bettola.it.html

### 28. B&B La Forgia
- **id:** `60e487e6-8867-4d5c-bee3-fcfdbffa7975`
- **source:** onboarding
- **slug:** `b-b-la-forgia-bettola`
- **città:** Bettola
- **indirizzo:** Località Negri, 29021 Negri PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-forgia-bettola
- **sito:** http://www.beblaforgia.it/
- **Google Maps:** https://maps.google.com/?cid=11497975341810346769&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-forgia-bettola.it.html

### 29. Da Nando Antica Osteria Hotel
- **id:** `844c7aa3-903a-493b-a54f-7e2fbc6b3f06`
- **source:** onboarding
- **slug:** `da-nando-antica-osteria-hotel-bettola`
- **città:** Bettola
- **indirizzo:** Frazione Godi, 19, 29019 Godi PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-nando-antica-osteria-hotel-bettola
- **sito:** http://albergodanando.it/
- **Google Maps:** https://maps.google.com/?cid=17399281250032081513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-nando-antica-osteria-hotel-bettola.it.html

### 30. Grazzano Antica Stazione
- **id:** `d7f7e1f0-3090-4b19-9030-8850a3a2a2d5`
- **source:** onboarding
- **slug:** `grazzano-antica-stazione-bettola`
- **città:** Bettola
- **indirizzo:** Via Stazione, 1, 29020 Grazzano Visconti PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grazzano-antica-stazione-bettola
- **sito:** https://www.grazzanoanticastazione.it/
- **Google Maps:** https://maps.google.com/?cid=18378887715759016665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grazzano-antica-stazione-bettola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

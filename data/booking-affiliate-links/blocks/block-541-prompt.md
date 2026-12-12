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

## Batch 541 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Italia e Lido
- **id:** `fda1b6c2-81d3-4a90-8a23-2c4b5d2d6c82`
- **source:** onboarding
- **slug:** `hotel-italia-e-lido-rapallo`
- **città:** Rapallo
- **indirizzo:** Lungomare Castello, 1, 16035 Rapallo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-e-lido-rapallo
- **sito:** http://www.italiaelido.com/
- **Google Maps:** https://maps.google.com/?cid=12089492347128477463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-e-lido-rapallo.it.html

### 2. Hotel Mondial
- **id:** `323be391-7062-4572-9873-dc353cd278b3`
- **source:** onboarding
- **slug:** `hotel-mondial-rapallo`
- **città:** Rapallo
- **indirizzo:** Via Ottavio Ferraretto, 10, 16035 Rapallo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mondial-rapallo
- **sito:** http://www.hotelmondialrapallo.it/
- **Google Maps:** https://maps.google.com/?cid=17338679647660090200&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mondial-rapallo.it.html

### 3. Acetylene B&B
- **id:** `86d0a695-d836-409d-a32f-391a03f49f1a`
- **source:** onboarding
- **slug:** `acetylene-b-b-rapolano-terme`
- **città:** Rapolano Terme
- **indirizzo:** Via Provinciale Nord, 7/int. 5, 53040 Rapolano Terme SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/acetylene-b-b-rapolano-terme
- **sito:** https://www.provinciasiena.com/utenti/osteria-il-quadrifoglio-Siena/osteria-il-quadrifoglio-Siena.asp
- **Google Maps:** https://maps.google.com/?cid=17103402925245499073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/acetylene-b-b-rapolano-terme.it.html

### 4. Alle Terme B&B Bio Rooms
- **id:** `7b447195-f897-48a7-8b62-2064fcd4c001`
- **source:** onboarding
- **slug:** `alle-terme-b-b-bio-rooms-rapolano-terme`
- **città:** Rapolano Terme
- **indirizzo:** Via S. Sebastiano, 27, 53040 Rapolano Terme SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-terme-b-b-bio-rooms-rapolano-terme
- **sito:** https://www.alle-terme.com/
- **Google Maps:** https://maps.google.com/?cid=7347368880475104375&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-terme-b-b-bio-rooms-rapolano-terme.it.html

### 5. B&B Boscodisotto Siena
- **id:** `b4a72195-a13c-4483-a22d-f22fd39ad78d`
- **source:** onboarding
- **slug:** `b-b-boscodisotto-siena-rapolano-terme`
- **città:** Rapolano Terme
- **indirizzo:** Località Casa Rotta, 91/b, 53040 Rapolano Terme SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-boscodisotto-siena-rapolano-terme
- **sito:** https://www.booking.com/hotel/it/boscodisotto.it.html?label=fac419jc-hotel-XX-it-boscodisotto-unspec-it-com-L:it-O:windowsS10-B:firefox-N:XX-S:bo-U:XX-H:s;sid=52405fa0adf7dd17d8d7573352fb09c2;dist=0&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=16287390049606741080&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-boscodisotto-siena-rapolano-terme.it.html

### 6. B&B San Paterno
- **id:** `90415950-5af0-4a68-b295-5d870638174b`
- **source:** onboarding
- **slug:** `b-b-san-paterno-rapolano-terme`
- **città:** Rapolano Terme
- **indirizzo:** Strada Comunale S. Paterno, 30, 53040 Rapolano Terme SI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-paterno-rapolano-terme
- **sito:** https://www.bed-and-breakfast-san-paterno.it/
- **Google Maps:** https://maps.google.com/?cid=1752051410893563005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-paterno-rapolano-terme.it.html

### 7. B&B L'OASI DEL VULTURE
- **id:** `e4f7ba48-9ddf-4315-a507-8ab484bc422c`
- **source:** onboarding
- **slug:** `b-b-l-oasi-del-vulture-rapolla`
- **città:** Rapolla
- **indirizzo:** Via Vulture, 179, 85027 Rapolla PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-oasi-del-vulture-rapolla
- **sito:** https://myhoteldetail.eu/b-amp-b-l-39-oasi-del-vulture-italy
- **Google Maps:** https://maps.google.com/?cid=1563486442275104993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-oasi-del-vulture-rapolla.it.html

### 8. Agriturismo Valle Ofanto
- **id:** `d67eaaca-7ab3-44eb-883c-227261d097b3`
- **source:** onboarding
- **slug:** `agriturismo-valle-ofanto-rapone`
- **città:** Rapone
- **indirizzo:** SS Ofantina, km 23, 85020 Rapone PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-valle-ofanto-rapone
- **sito:** https://www.valleofanto.com/
- **Google Maps:** https://maps.google.com/?cid=6876413026090907189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-valle-ofanto-rapone.it.html

### 9. Locanda Margherita B&B
- **id:** `6bbf70c5-de7e-4c5c-9d0b-96748bb3a6c3`
- **source:** onboarding
- **slug:** `locanda-margherita-b-b-rassa`
- **città:** Rassa
- **indirizzo:** G., Via Guglielmo Marconi, 60, 13020 Rassa VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-margherita-b-b-rassa
- **sito:** https://www.locandamargherita.com/
- **Google Maps:** https://maps.google.com/?cid=7781205177987701367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-margherita-b-b-rassa.it.html

### 10. Corte Antica Luxury
- **id:** `89e46424-feec-42b4-8e94-a679d6961b16`
- **source:** onboarding
- **slug:** `corte-antica-luxury-delia`
- **città:** Ravanusa
- **indirizzo:** Corso Giuseppe Garibaldi, 237, 92029 Ravanusa AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-antica-luxury-delia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15871837559892940810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-antica-luxury-delia.it.html

### 11. R&B Il Principe
- **id:** `209b389e-6d1c-4ac3-9f8c-5fd06e488d98`
- **source:** onboarding
- **slug:** `r-b-il-principe-butera`
- **città:** Ravanusa
- **indirizzo:** Via Principe Amedeo, 21, 92029 Ravanusa AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/r-b-il-principe-butera
- **sito:** http://www.bb-ilprincipe.it/
- **Google Maps:** https://maps.google.com/?cid=4482534751885188778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/r-b-il-principe-butera.it.html

### 12. Bed & Breakfast La Corte di Adelina
- **id:** `56fe4fbd-0b20-4edd-8cbf-c4208a61f78a`
- **source:** onboarding
- **slug:** `bed-breakfast-la-corte-di-adelina-ravarino`
- **città:** Ravarino
- **indirizzo:** Via Viazzola, 1704/b, 41017 Ravarino MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-corte-di-adelina-ravarino
- **sito:** https://www.lacortediadelina.com/
- **Google Maps:** https://maps.google.com/?cid=6405202607601348743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-corte-di-adelina-ravarino.it.html

### 13. Hotel La Perla - Restaurant&Wellness
- **id:** `636dab7a-4859-4e71-9b17-b3a78928540d`
- **source:** onboarding
- **slug:** `hotel-la-perla-restaurant-wellness-ravascletto`
- **città:** Ravascletto
- **indirizzo:** Via S. Spirito, 43, 33020 Ravascletto UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-perla-restaurant-wellness-ravascletto
- **sito:** https://www.laperlahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=17682961809950596122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-perla-restaurant-wellness-ravascletto.it.html

### 14. Hotel Ristorante Bellavista
- **id:** `5e347974-b86e-4fe0-a0d7-58cff7a59de4`
- **source:** onboarding
- **slug:** `hotel-ristorante-bellavista-ravascletto`
- **città:** Ravascletto
- **indirizzo:** Viale Edelweiss, 11, 33020 Ravascletto UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bellavista-ravascletto
- **sito:** http://www.bellavistaravascletto.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=4947509287416118219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bellavista-ravascletto.it.html

### 15. Belmond Hotel Caruso
- **id:** `c159b01d-c291-4248-99e4-1195ce47c4b3`
- **source:** onboarding
- **slug:** `belmond-hotel-caruso-ravello`
- **città:** Ravello
- **indirizzo:** Piazza San Giovanni del Toro 2, 84010 Ravello (SA), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmond-hotel-caruso-ravello
- **sito:** https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Belmond%20Hotel%20Caruso%2040.6492%2014.6126
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmond-hotel-caruso-ravello.it.html

### 16. Caruso, A Belmond Hotel, Amalfi Coast
- **id:** `7b50495d-4416-44f9-a293-2fbd0b1c4d35`
- **source:** onboarding
- **slug:** `caruso-a-belmond-hotel-amalfi-coast-ravello`
- **città:** Ravello
- **indirizzo:** Piazza S. Giovanni del Toro, 2, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caruso-a-belmond-hotel-amalfi-coast-ravello
- **sito:** https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-hotel-caruso/?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=17036221702934336167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caruso-a-belmond-hotel-amalfi-coast-ravello.it.html

### 17. Garden Ravello Hotel
- **id:** `56ef5795-8a98-43af-a008-c3ed6c8bb652`
- **source:** onboarding
- **slug:** `garden-ravello-hotel-ravello`
- **città:** Ravello
- **indirizzo:** Via Giovanni Boccaccio, 4, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garden-ravello-hotel-ravello
- **sito:** http://www.gardenravello.com/
- **Google Maps:** https://maps.google.com/?cid=176700363787211964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garden-ravello-hotel-ravello.it.html

### 18. Hotel Bonadies
- **id:** `09ff8511-a8d5-48b6-aa15-cd45ccb6e719`
- **source:** onboarding
- **slug:** `hotel-bonadies-ravello`
- **città:** Ravello
- **indirizzo:** Piazza Fontana Moresca, 5, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bonadies-ravello
- **sito:** http://www.hotelbonadies.com/
- **Google Maps:** https://maps.google.com/?cid=1864039715153416814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bonadies-ravello.it.html

### 19. Hotel Giordano
- **id:** `1740aeec-291a-4acc-b78d-4be97a060a17`
- **source:** onboarding
- **slug:** `hotel-giordano-ravello`
- **città:** Ravello
- **indirizzo:** Via Santissima Trinità, 14, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giordano-ravello
- **sito:** http://www.giordanohotel.it/
- **Google Maps:** https://maps.google.com/?cid=11310051889566526024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giordano-ravello.it.html

### 20. Hotel Graal
- **id:** `a103e0ad-db57-49fe-993e-09679904fac1`
- **source:** onboarding
- **slug:** `hotel-graal-ravello`
- **città:** Ravello
- **indirizzo:** Via della Repubblica, 8, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-graal-ravello
- **sito:** http://www.hotelgraal.it/
- **Google Maps:** https://maps.google.com/?cid=4616544930954791256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-graal-ravello.it.html

### 21. Hotel La Moresca
- **id:** `7052bf87-4b67-459b-adc8-90aee0eaa600`
- **source:** onboarding
- **slug:** `hotel-la-moresca-ravello`
- **città:** Ravello
- **indirizzo:** Piazza Fontana Moresca, 8, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-moresca-ravello
- **sito:** https://www.lamorescaravello.com/
- **Google Maps:** https://maps.google.com/?cid=10744908516221738098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-moresca-ravello.it.html

### 22. Hotel Palazzo Confalone
- **id:** `9e38a61d-f529-4e80-81d7-62d412b7e194`
- **source:** onboarding
- **slug:** `hotel-palazzo-confalone-ravello`
- **città:** Ravello
- **indirizzo:** Via S. Giovanni del Toro, 16, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-confalone-ravello
- **sito:** https://palazzoconfalone.it/
- **Google Maps:** https://maps.google.com/?cid=16368989489288047528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-confalone-ravello.it.html

### 23. Hotel Rufolo
- **id:** `b113283c-392a-496b-bfd1-a7821a412f6b`
- **source:** onboarding
- **slug:** `hotel-rufolo-ravello`
- **città:** Ravello
- **indirizzo:** Via S. Francesco, 1, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rufolo-ravello
- **sito:** http://www.hotelrufolo.com/
- **Google Maps:** https://maps.google.com/?cid=14983179192128627501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rufolo-ravello.it.html

### 24. Hotel Toro
- **id:** `a7d39662-1412-4724-ba7b-692972745e25`
- **source:** onboarding
- **slug:** `hotel-toro-ravello`
- **città:** Ravello
- **indirizzo:** Via Roma, 16, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-toro-ravello
- **sito:** http://www.hoteltoro.it/
- **Google Maps:** https://maps.google.com/?cid=12221725105886909659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-toro-ravello.it.html

### 25. Hotel Villa Fraulo
- **id:** `051f26e6-52e0-4898-8d75-4036bacba421`
- **source:** onboarding
- **slug:** `hotel-villa-fraulo-ravello`
- **città:** Ravello
- **indirizzo:** Via Giovanni Boccaccio, 7, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-fraulo-ravello
- **sito:** https://www.villafraulo.com/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15491276215163777815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-fraulo-ravello.it.html

### 26. Palazzo Avino
- **id:** `366a2ed7-3222-42db-a66a-26acb7fbd635`
- **source:** onboarding
- **slug:** `palazzo-avino-ravello`
- **città:** Ravello
- **indirizzo:** Via S. Giovanni del Toro, 28, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-avino-ravello
- **sito:** http://www.palazzoavino.com/
- **Google Maps:** https://maps.google.com/?cid=6154437030538717368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-avino-ravello.it.html

### 27. Ravello Art Hotel Marmorata
- **id:** `65913f25-aa5f-402e-bff4-b651281da0ac`
- **source:** onboarding
- **slug:** `ravello-art-hotel-marmorata-ravello`
- **città:** Ravello
- **indirizzo:** Via Bizantina, 3, 84010 Marmorata SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ravello-art-hotel-marmorata-ravello
- **sito:** https://www.hotelmarmorata.com/?utm_source=gmb&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=15178703168565056230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ravello-art-hotel-marmorata-ravello.it.html

### 28. Villa Amore
- **id:** `a3bbb5f8-c3b5-4607-ac2b-626e99cac28c`
- **source:** onboarding
- **slug:** `villa-amore-ravello`
- **città:** Ravello
- **indirizzo:** Via dei Fusco, 5, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-amore-ravello
- **sito:** http://www.villaamore.it/
- **Google Maps:** https://maps.google.com/?cid=15463375253837162278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-amore-ravello.it.html

### 29. Villa Margherita
- **id:** `2ff543f6-68d0-40c5-b051-d4ed23a44c4d`
- **source:** onboarding
- **slug:** `villa-margherita-ravello`
- **città:** Ravello
- **indirizzo:** Via Santa Margherita, 7, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-margherita-ravello
- **sito:** https://www.belmond.com/hotels/europe/italy/amalfi-coast/belmond-villa-margherita/?utm_source=local_search&utm_medium=link&utm_campaign=google_business
- **Google Maps:** https://maps.google.com/?cid=6376285099874845171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-margherita-ravello.it.html

### 30. Villa Piedimonte
- **id:** `e24fb99e-aa6a-4ecd-a092-0d0d83d6bddb`
- **source:** onboarding
- **slug:** `villa-piedimonte-ravello`
- **città:** Ravello
- **indirizzo:** Via della Repubblica, 1, 84010 Ravello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-piedimonte-ravello
- **sito:** http://www.villapiedimonte.com/
- **Google Maps:** https://maps.google.com/?cid=10000195355456495085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-piedimonte-ravello.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

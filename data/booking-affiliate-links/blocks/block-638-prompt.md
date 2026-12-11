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

## Batch 638 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Beverita
- **id:** `602cf9f7-1648-40cd-b3bc-e51a18b3f689`
- **source:** onboarding
- **slug:** `la-beverita-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Via dell'Opera, 10, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-beverita-ventimiglia
- **sito:** http://labaverita.com.es/
- **Google Maps:** https://maps.google.com/?cid=1151612364193184778&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-beverita-ventimiglia.it.html

### 2. Le Vecchie Poste
- **id:** `121759de-a8b8-41e4-8a63-2af9d4531b1d`
- **source:** onboarding
- **slug:** `le-vecchie-poste-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Via Roma, 21, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-vecchie-poste-ventimiglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6525362817022366599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-vecchie-poste-ventimiglia.it.html

### 3. Lo Scoiattolo
- **id:** `d3414837-7601-48be-81d8-5ecc752419ed`
- **source:** onboarding
- **slug:** `lo-scoiattolo-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Frazione Verrandi, 1, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-scoiattolo-ventimiglia
- **sito:** http://www.agriturismo-loscoiattolo.it/
- **Google Maps:** https://maps.google.com/?cid=80012188158299394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-scoiattolo-ventimiglia.it.html

### 4. Un Mare di Fiori
- **id:** `354f96f5-4e3e-42f3-9860-e8546f36ab04`
- **source:** onboarding
- **slug:** `un-mare-di-fiori-ventimiglia`
- **città:** Ventimiglia
- **indirizzo:** Corso Nizza, 162, 18039 Ventimiglia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/un-mare-di-fiori-ventimiglia
- **sito:** http://www.agriturismounmaredifiori.com/
- **Google Maps:** https://maps.google.com/?cid=11897191205674446946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/un-mare-di-fiori-ventimiglia.it.html

### 5. Agriturismo Casali Scjs
- **id:** `a9e002ff-6de2-4bc5-9911-0e9130b368eb`
- **source:** onboarding
- **slug:** `agriturismo-casali-scjs-venzone`
- **città:** Venzone
- **indirizzo:** Strada Scjs, 1 33010, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-casali-scjs-venzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15075426145714086510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-casali-scjs-venzone.it.html

### 6. Casa Bliss Venzone
- **id:** `8217bdf5-b703-4088-971d-64962b20ec63`
- **source:** onboarding
- **slug:** `casa-bliss-venzone-venzone`
- **città:** Venzone
- **indirizzo:** Via Alberton del Colle, 14, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bliss-venzone-venzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3224386541304811645&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bliss-venzone-venzone.it.html

### 7. Civico17
- **id:** `3b9704e3-8f8c-45d0-8997-f8c2b5092756`
- **source:** onboarding
- **slug:** `civico17-venzone`
- **città:** Venzone
- **indirizzo:** Piazza Municipio, 17, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico17-venzone
- **sito:** https://civico-17.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=13358569856211142254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico17-venzone.it.html

### 8. Da Michele Albergo Ristorante Pizzeria
- **id:** `c35925b4-c429-46a6-adad-2c96edeb7a7a`
- **source:** onboarding
- **slug:** `da-michele-albergo-ristorante-pizzeria-venzone`
- **città:** Venzone
- **indirizzo:** Via Pontebbana, 20, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-michele-albergo-ristorante-pizzeria-venzone
- **sito:** http://albergodamichele.it/
- **Google Maps:** https://maps.google.com/?cid=17961855736200718469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-michele-albergo-ristorante-pizzeria-venzone.it.html

### 9. L'intermezzo
- **id:** `8bb57df4-aff6-4443-81d2-87b6acb413d3`
- **source:** onboarding
- **slug:** `l-intermezzo-venzone`
- **città:** Venzone
- **indirizzo:** Via Sottomonte, 28, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-intermezzo-venzone
- **sito:** https://www.lintermezzo.com/
- **Google Maps:** https://maps.google.com/?cid=6263436891039790749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-intermezzo-venzone.it.html

### 10. La Culla D'oro - Bedrooms - Zimmer
- **id:** `eeb8e460-2db2-412d-9785-6fe53a369ad9`
- **source:** onboarding
- **slug:** `la-culla-d-oro-bedrooms-zimmer-venzone`
- **città:** Venzone
- **indirizzo:** Via Pontebbana, 29, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-culla-d-oro-bedrooms-zimmer-venzone
- **sito:** https://www.laculladoro.it/
- **Google Maps:** https://maps.google.com/?cid=5500521249709941538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-culla-d-oro-bedrooms-zimmer-venzone.it.html

### 11. Osteria Al Fogolar
- **id:** `8facd70e-2260-4119-bfd4-1b3beea53698`
- **source:** onboarding
- **slug:** `osteria-al-fogolar-venzone`
- **città:** Venzone
- **indirizzo:** Via Antonio Bidernuccio, 8, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/osteria-al-fogolar-venzone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13250728845085402469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/osteria-al-fogolar-venzone.it.html

### 12. Sleep in Venzone
- **id:** `c975f10e-ee4e-427d-87fb-cc818177d0ea`
- **source:** onboarding
- **slug:** `sleep-in-venzone-venzone`
- **città:** Venzone
- **indirizzo:** Via Pietro Petrolo, 14, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sleep-in-venzone-venzone
- **sito:** https://www.stopsleepudine.com/sleep-venzone-camere-venzone/
- **Google Maps:** https://maps.google.com/?cid=12053111292539275900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sleep-in-venzone-venzone.it.html

### 13. Sleep In Venzone Depandance
- **id:** `a4b9289d-fe3c-4c08-a639-323911a1ae57`
- **source:** onboarding
- **slug:** `sleep-in-venzone-depandance-venzone`
- **città:** Venzone
- **indirizzo:** Via Pietro Petrolo, 10, 33010 Venzone UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sleep-in-venzone-depandance-venzone
- **sito:** https://www.stopsleepudine.com/sleep-venzone-depandance-camere-venzone/
- **Google Maps:** https://maps.google.com/?cid=2179567136929980195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sleep-in-venzone-depandance-venzone.it.html

### 14. Bala Dream House
- **id:** `197b138a-4c82-4cb4-aa87-a8308f7d1634`
- **source:** onboarding
- **slug:** `bala-dream-house-verano-brianza`
- **città:** Verano Brianza
- **indirizzo:** Via Alessandro Volta, 2, 20843 Verano Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bala-dream-house-verano-brianza
- **sito:** http://www.baladreamhouse.it/
- **Google Maps:** https://maps.google.com/?cid=6085140287422405546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bala-dream-house-verano-brianza.it.html

### 15. Beija Flor b&b
- **id:** `67a063f3-4047-4691-90aa-31ebef80745b`
- **source:** onboarding
- **slug:** `beija-flor-b-b-verano-brianza`
- **città:** Verano Brianza
- **indirizzo:** Via XXIV Maggio, 39, 20843 Verano Brianza MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beija-flor-b-b-verano-brianza
- **sito:** https://beijaflorbb.weebly.com/
- **Google Maps:** https://maps.google.com/?cid=7958029954972547635&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beija-flor-b-b-verano-brianza.it.html

### 16. Agriturismo Il Monterosso
- **id:** `02de6def-3dab-4a24-804c-0c66c6909a13`
- **source:** onboarding
- **slug:** `agriturismo-il-monterosso-brunello`
- **città:** Verbania
- **indirizzo:** Via Al Monte Rosso 6 unica strada aperta: parte da, Viale Giuseppe Azari, n. 127, 28925 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-monterosso-brunello
- **sito:** http://www.ilmonterosso.it/
- **Google Maps:** https://maps.google.com/?cid=6006688403692197677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-monterosso-brunello.it.html

### 17. Hotel Ancora
- **id:** `78936187-e4ce-4194-bc57-08afbf9bdf7f`
- **source:** onboarding
- **slug:** `hotel-ancora-verbania`
- **città:** Verbania
- **indirizzo:** Corso Goffredo Mameli, 65, 28921 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ancora-verbania
- **sito:** https://www.hotelancora.it/
- **Google Maps:** https://maps.google.com/?cid=10808972401370134382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ancora-verbania.it.html

### 18. Hotel Pesce d'Oro
- **id:** `61268f73-a45a-48ff-ae4c-220ad49e4a24`
- **source:** onboarding
- **slug:** `hotel-pesce-d-oro-verbania`
- **città:** Verbania
- **indirizzo:** Via Paolo Troubetzkoy, 136, 28925 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pesce-d-oro-verbania
- **sito:** https://hotelpescedoro.it/
- **Google Maps:** https://maps.google.com/?cid=14807598149166972370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pesce-d-oro-verbania.it.html

### 19. Hotel Residence Zust
- **id:** `975530d7-1925-44ed-b463-5a2376a6efa5`
- **source:** onboarding
- **slug:** `hotel-residence-zust-verbania`
- **città:** Verbania
- **indirizzo:** Via Ticino, 39, 28921 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-zust-verbania
- **sito:** http://www.hotelzust.com/
- **Google Maps:** https://maps.google.com/?cid=1604388858043097367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-zust-verbania.it.html

### 20. Hotel Sant'Anna
- **id:** `17e48437-b45d-459a-8b29-805163ac8bf7`
- **source:** onboarding
- **slug:** `hotel-sant-anna-verbania`
- **città:** Verbania
- **indirizzo:** Viale Sant'Anna, 65, 28922 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sant-anna-verbania
- **sito:** http://www.hotelsantanna.it/
- **Google Maps:** https://maps.google.com/?cid=1755184396774777692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sant-anna-verbania.it.html

### 21. Ostello di Verbania
- **id:** `b00faafc-3835-4672-90ef-65997dfd5311`
- **source:** onboarding
- **slug:** `ostello-di-verbania-verbania`
- **città:** Verbania
- **indirizzo:** Salita Edmondo Borri, 7, 28922 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-di-verbania-verbania
- **sito:** http://www.ostelloverbania.com/
- **Google Maps:** https://maps.google.com/?cid=18210063470203886573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-di-verbania-verbania.it.html

### 22. Residenza Lisy Rooms Affittacamere
- **id:** `40a051b2-ca3b-4147-8664-3a1a29aadfb6`
- **source:** onboarding
- **slug:** `residenza-lisy-rooms-affittacamere-verbania`
- **città:** Verbania
- **indirizzo:** Via S. Martino, 8, 28923 Verbania VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-lisy-rooms-affittacamere-verbania
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17316654274338599753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-lisy-rooms-affittacamere-verbania.it.html

### 23. Tik Tak Bed and Breakfast
- **id:** `bb94fda9-0181-400b-9a86-c8ba7c5fb0c1`
- **source:** onboarding
- **slug:** `tik-tak-bed-and-breakfast-verbicaro`
- **città:** Verbicaro
- **indirizzo:** Via Orologio, 62, 87020 Verbicaro CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tik-tak-bed-and-breakfast-verbicaro
- **sito:** http://www.tiktakbedandbreakfast.it/
- **Google Maps:** https://maps.google.com/?cid=8767711913839758607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tik-tak-bed-and-breakfast-verbicaro.it.html

### 24. Hotel Saligari
- **id:** `f5d44c5f-28bb-4030-9f47-bf49b1911ae6`
- **source:** onboarding
- **slug:** `hotel-saligari-verceia`
- **città:** Verceia
- **indirizzo:** Via Mario Copes, 397, 23020 Verceia SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saligari-verceia
- **sito:** http://www.hotelsaligari.com/
- **Google Maps:** https://maps.google.com/?cid=8563685369495090846&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saligari-verceia.it.html

### 25. Alfieri Guest House
- **id:** `24953149-afe2-425c-b719-4cd89ad3eefe`
- **source:** onboarding
- **slug:** `alfieri-guest-house-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Vittorio Alfieri, 19, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alfieri-guest-house-vercelli
- **sito:** https://www.booking.com/hotel/it/alfieri-guest-house-vercelli.it.html
- **Google Maps:** https://maps.google.com/?cid=5428661689761933928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alfieri-guest-house-vercelli.it.html

### 26. B&B L’Altro Tempo
- **id:** `6d46a8e5-3571-40b8-abd5-359160345e9b`
- **source:** onboarding
- **slug:** `b-b-l-altro-tempo-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Leonardo Walter Manzone, 19, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-altro-tempo-vercelli
- **sito:** https://beblaltrotempo.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=10210025130493437952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-altro-tempo-vercelli.it.html

### 27. B&B L'Antico Vicolo Vercelli
- **id:** `f6075b9f-341e-40bf-b94a-230084a4b81e`
- **source:** onboarding
- **slug:** `b-b-l-antico-vicolo-vercelli-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Fiume, 105, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-antico-vicolo-vercelli-vercelli
- **sito:** https://www.anticovicolovercellibeb.com/
- **Google Maps:** https://maps.google.com/?cid=7895034111894857876&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-antico-vicolo-vercelli-vercelli.it.html

### 28. B&B Sant'Andrea
- **id:** `0cdd1ad6-36cf-4740-a7af-edf00dd1e2c6`
- **source:** onboarding
- **slug:** `b-b-sant-andrea-vercelli`
- **città:** Vercelli
- **indirizzo:** Via Galileo Ferraris, 108, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sant-andrea-vercelli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3723690436225069363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sant-andrea-vercelli.it.html

### 29. Bed & Breakfast Casa di Nonna
- **id:** `da02579e-f5af-4153-9e99-6b7ac2cf58e8`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-di-nonna-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Giuseppe Garibaldi, 9, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-di-nonna-vercelli
- **sito:** http://www.casadinonnavercelli.it/
- **Google Maps:** https://maps.google.com/?cid=12885578137529208867&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-di-nonna-vercelli.it.html

### 30. Bed and Breakfast la Rosa Bianca
- **id:** `d4f335b6-5385-45c8-b825-5f60ecb360cd`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-rosa-bianca-vercelli`
- **città:** Vercelli
- **indirizzo:** Corso Alessandro Salamano, 80, 13100 Vercelli VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-rosa-bianca-vercelli
- **sito:** https://www.instagram.com/b.e.b.rosa.bianca/
- **Google Maps:** https://maps.google.com/?cid=12338546271291156211&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-rosa-bianca-vercelli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

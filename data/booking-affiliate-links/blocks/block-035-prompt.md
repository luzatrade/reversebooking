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

## Batch 035 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Terrazza
- **id:** `dac1d2e4-5b13-4475-a76d-bc8a02e4d778`
- **source:** onboarding
- **slug:** `la-terrazza-albiano-d-ivrea`
- **città:** Albiano d'Ivrea
- **indirizzo:** Piazza Caduti, 10030 Vestignè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-albiano-d-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16447830400781920112&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-albiano-d-ivrea.it.html

### 2. Villa d'Azeglio
- **id:** `a324859f-d264-489a-bfed-61c471aee3c1`
- **source:** onboarding
- **slug:** `villa-d-azeglio-albiano-d-ivrea`
- **città:** Albiano d'Ivrea
- **indirizzo:** Via Azeglio, 17, 10010 Albiano d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-d-azeglio-albiano-d-ivrea
- **sito:** https://www.villadazeglio.com/
- **Google Maps:** https://maps.google.com/?cid=16434259928444228274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-d-azeglio-albiano-d-ivrea.it.html

### 3. Villa San Martino B&B
- **id:** `f3c5c74e-b02c-43da-9c1a-bad43010cd01`
- **source:** onboarding
- **slug:** `villa-san-martino-b-b-albiano-d-ivrea`
- **città:** Albiano d'Ivrea
- **indirizzo:** Str. Conversa, 19/1, 10010 Albiano d'Ivrea TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-martino-b-b-albiano-d-ivrea
- **sito:** https://www.rmhospitality.it/
- **Google Maps:** https://maps.google.com/?cid=18252491718662809883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-martino-b-b-albiano-d-ivrea.it.html

### 4. B&B Il sogno di Calipso
- **id:** `d40da5a8-89fc-451f-9af2-600ad0947e54`
- **source:** onboarding
- **slug:** `b-b-il-sogno-di-calipso-albidona`
- **città:** Albidona
- **indirizzo:** Via Capri, 1, 87071 Marina di Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sogno-di-calipso-albidona
- **sito:** https://recommendedbypeter.com/il-sogno-di-calipso-italy
- **Google Maps:** https://maps.google.com/?cid=5234517628454574699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sogno-di-calipso-albidona.it.html

### 5. B&B Il Vecchio Pescatore
- **id:** `c9b50b66-c673-4d07-970e-10d17452e2c0`
- **source:** onboarding
- **slug:** `b-b-il-vecchio-pescatore-albidona`
- **città:** Albidona
- **indirizzo:** Via Lampedusa, 87071 Marina di Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vecchio-pescatore-albidona
- **sito:** https://bbilvecchiopescatore.top/
- **Google Maps:** https://maps.google.com/?cid=12208266857268686752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vecchio-pescatore-albidona.it.html

### 6. B&B Mare E Monti
- **id:** `13e71e01-f59c-47e8-9e1c-2d37abe3af81`
- **source:** onboarding
- **slug:** `b-b-mare-e-monti-albidona`
- **città:** Albidona
- **indirizzo:** Via Filippo Turati, 6, 87070 Albidona CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mare-e-monti-albidona
- **sito:** https://bbtufaroalbidona.wixsite.com/home
- **Google Maps:** https://maps.google.com/?cid=14029516035542547888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mare-e-monti-albidona.it.html

### 7. Hotel Ristorante Pizzeria 111
- **id:** `1a8b83a3-3464-49dc-b830-c1c34ef8978d`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-111-albidona`
- **città:** Albidona
- **indirizzo:** contrada pantano, S.da Statale 106 Jonica, 87076 Villapiana Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-111-albidona
- **sito:** http://www.hotelristorante111.org/
- **Google Maps:** https://maps.google.com/?cid=11309170962720425989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-111-albidona.it.html

### 8. Hotel Villa S. Maria
- **id:** `98e89645-16d8-48bc-9757-2cc138a547b8`
- **source:** onboarding
- **slug:** `hotel-villa-s-maria-albidona`
- **città:** Albidona
- **indirizzo:** Via Nazionale SS92, 87070 Cerchiara di Calabria CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-s-maria-albidona
- **sito:** http://www.hotelvillasantamaria.it/online/
- **Google Maps:** https://maps.google.com/?cid=12481391954115634505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-s-maria-albidona.it.html

### 9. La Dimora dei Nonni
- **id:** `9dc0af80-2ca1-47b9-8d12-0f298da0194c`
- **source:** onboarding
- **slug:** `la-dimora-dei-nonni-albidona`
- **città:** Albidona
- **indirizzo:** Via Duca D'Aosta, 6, 87070 Albidona CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-dei-nonni-albidona
- **sito:** http://terredilevidonia.it/
- **Google Maps:** https://maps.google.com/?cid=15427988039317263447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-dei-nonni-albidona.it.html

### 10. Luxury House
- **id:** `7021169b-7b08-4fa6-a1e0-65993fd16b9f`
- **source:** onboarding
- **slug:** `luxury-house-albidona`
- **città:** Albidona
- **indirizzo:** Via Nazionale, 87076 Villapiana Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-house-albidona
- **sito:** https://evelynstravelexperience.eu/luxury-house-villapiana-lido1-italy
- **Google Maps:** https://maps.google.com/?cid=12929581526119516194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-house-albidona.it.html

### 11. Masseria Torre di Albidona
- **id:** `4a4bad6a-4fa7-4518-be18-b1daabbc8f4e`
- **source:** onboarding
- **slug:** `masseria-torre-di-albidona-albidona`
- **città:** Albidona
- **indirizzo:** 87075 Piana della Torre CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-torre-di-albidona-albidona
- **sito:** http://torredialbidona.com/
- **Google Maps:** https://maps.google.com/?cid=2730299219828612563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-torre-di-albidona-albidona.it.html

### 12. Merigio'
- **id:** `c0ea120c-2c10-41f6-90b0-5ddcd80443ae`
- **source:** onboarding
- **slug:** `merigio-albidona`
- **città:** Albidona
- **indirizzo:** Via delle Gardenie, 95, 87076 Villapiana Lido CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/merigio-albidona
- **sito:** http://www.merigio.it/
- **Google Maps:** https://maps.google.com/?cid=8775915915802646345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/merigio-albidona.it.html

### 13. Aurora Rooms & Suite
- **id:** `36f48305-93ce-441c-b2e2-5b9f964ba0ec`
- **source:** onboarding
- **slug:** `aurora-rooms-suite-albignasego`
- **città:** Albignasego
- **indirizzo:** Via Roma, 238, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aurora-rooms-suite-albignasego
- **sito:** https://www.aurorarooms.com/
- **Google Maps:** https://maps.google.com/?cid=13524085960772151534&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aurora-rooms-suite-albignasego.it.html

### 14. B&B Alle Ortensie
- **id:** `ac31dc99-bf1f-4558-9c60-6f87ff2caf22`
- **source:** onboarding
- **slug:** `b-b-alle-ortensie-albignasego`
- **città:** Albignasego
- **indirizzo:** Cin : IT028003C16QQZVHCT, Vicolo Giacomo Zanella, 26A, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alle-ortensie-albignasego
- **sito:** http://www.alleortensiebb.it/
- **Google Maps:** https://maps.google.com/?cid=9180203346749186801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alle-ortensie-albignasego.it.html

### 15. Baràca Padova
- **id:** `e23f6dd3-a9ee-44d6-89bf-571246dd423d`
- **source:** onboarding
- **slug:** `baraca-padova-albignasego`
- **città:** Albignasego
- **indirizzo:** Via Battaglia, 37, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/baraca-padova-albignasego
- **sito:** https://www.facebook.com/BaracaPadova/?ref=bookmarks
- **Google Maps:** https://maps.google.com/?cid=5037479322193566433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/baraca-padova-albignasego.it.html

### 16. Bread and Butter rooms
- **id:** `b6836904-71f1-47d7-bf37-806d47b3f391`
- **source:** onboarding
- **slug:** `bread-and-butter-rooms-albignasego`
- **città:** Albignasego
- **indirizzo:** Via G. Galilei, 107, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bread-and-butter-rooms-albignasego
- **sito:** https://www.breadandbutter-rooms.com/
- **Google Maps:** https://maps.google.com/?cid=2727951878818965523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bread-and-butter-rooms-albignasego.it.html

### 17. Guest House Margherita
- **id:** `a468b160-0b7c-420f-adcb-ef20c346b99b`
- **source:** onboarding
- **slug:** `guest-house-margherita-albignasego`
- **città:** Albignasego
- **indirizzo:** Via F. Petrarca, 1, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-margherita-albignasego
- **sito:** http://www.guesthousemargherita.com/
- **Google Maps:** https://maps.google.com/?cid=11915676577193484527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-margherita-albignasego.it.html

### 18. HOTEL COLONNA
- **id:** `834c4883-860c-459d-8d0a-fd5b271f6c73`
- **source:** onboarding
- **slug:** `hotel-colonna-albignasego`
- **città:** Albignasego
- **indirizzo:** Via Roma, 174, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-colonna-albignasego
- **sito:** https://www.colonnahotel.it/
- **Google Maps:** https://maps.google.com/?cid=2675440534936466988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-colonna-albignasego.it.html

### 19. Hotel Master
- **id:** `8b9c724a-e5a3-4151-b1fe-2e710b50c3b8`
- **source:** onboarding
- **slug:** `hotel-master-albignasego`
- **città:** Albignasego
- **indirizzo:** Via G. Mameli, 89, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-master-albignasego
- **sito:** http://www.hotelmaster.it/
- **Google Maps:** https://maps.google.com/?cid=14337393167335333040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-master-albignasego.it.html

### 20. Martina's Rooms
- **id:** `e08de48a-983a-4549-ba4e-38700aed219e`
- **source:** onboarding
- **slug:** `martina-s-rooms-albignasego`
- **città:** Albignasego
- **indirizzo:** Via Roma, 80, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/martina-s-rooms-albignasego
- **sito:** https://martinasroomit.wordpress.com/
- **Google Maps:** https://maps.google.com/?cid=9399474076486160102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/martina-s-rooms-albignasego.it.html

### 21. SAN PIO X Farm since 1708 - Agricampeggio - Area Camper
- **id:** `2a47ae35-8df0-45c8-9e36-de9faeb36e91`
- **source:** onboarding
- **slug:** `san-pio-x-farm-since-1708-agricampeggio-area-cam-albignasego`
- **città:** Albignasego
- **indirizzo:** Vicolo S. Pio X, 37, 35020 Albignasego PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-pio-x-farm-since-1708-agricampeggio-area-cam-albignasego
- **sito:** http://www.sanpiox1708.it/
- **Google Maps:** https://maps.google.com/?cid=14297186644224209108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-pio-x-farm-since-1708-agricampeggio-area-cam-albignasego.it.html

### 22. Villa San Bonifacio - Veneto Villa Mandriola
- **id:** `6e43c44e-9e10-4c0e-8abb-1c1bbfa5349d`
- **source:** onboarding
- **slug:** `villa-san-bonifacio-veneto-villa-mandriola-albignasego`
- **città:** Albignasego
- **indirizzo:** Via Sebastiano Caboto, 10, 35020 Mandriola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-san-bonifacio-veneto-villa-mandriola-albignasego
- **sito:** https://www.venetovilla.com/
- **Google Maps:** https://maps.google.com/?cid=11256056706210709997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-san-bonifacio-veneto-villa-mandriola-albignasego.it.html

### 23. Agriturismo Bellarosa Bio
- **id:** `dee50705-5112-494c-b824-28022da6f9a3`
- **source:** onboarding
- **slug:** `agriturismo-bellarosa-bio-albinea`
- **città:** Albinea
- **indirizzo:** Via Roncosano, 11, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bellarosa-bio-albinea
- **sito:** http://www.bellarosabio.com/
- **Google Maps:** https://maps.google.com/?cid=4561400890632734445&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bellarosa-bio-albinea.it.html

### 24. B&B Des Artistes
- **id:** `6a9ea4a4-8c4a-4ddb-8804-688ec7a770f0`
- **source:** onboarding
- **slug:** `b-b-des-artistes-albinea`
- **città:** Albinea
- **indirizzo:** Via E. Zacconi, 19, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-des-artistes-albinea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4812399387128306821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-des-artistes-albinea.it.html

### 25. Bed And Breakfast Rosati
- **id:** `fd6b190c-0a49-40d2-9fe8-a72f36c08d7d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-rosati-albinea`
- **città:** Albinea
- **indirizzo:** Via Filippo Re, 1, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-rosati-albinea
- **sito:** https://www.bedrosati.it/
- **Google Maps:** https://maps.google.com/?cid=11384842982514835540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-rosati-albinea.it.html

### 26. BORGO CAPRARI -affittacamere-
- **id:** `bc5ca1e0-08c7-4c6b-ba14-80f77bdf48ed`
- **source:** onboarding
- **slug:** `borgo-caprari-affittacamere-albinea`
- **città:** Albinea
- **indirizzo:** Via Crostolo, 1, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-caprari-affittacamere-albinea
- **sito:** https://www.borgocaprari.com/
- **Google Maps:** https://maps.google.com/?cid=6119027362263578737&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-caprari-affittacamere-albinea.it.html

### 27. CASA EMILIA B&B Albinea
- **id:** `ed1a7325-8018-4ae6-874b-7913e00f0f3a`
- **source:** onboarding
- **slug:** `casa-emilia-b-b-albinea-albinea`
- **città:** Albinea
- **indirizzo:** Via Giuseppe Garibaldi, 31/1, 42020 Albinea RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-emilia-b-b-albinea-albinea
- **sito:** https://www.instagram.com/casaemilia_bnb/
- **Google Maps:** https://maps.google.com/?cid=17933701081628619447&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-emilia-b-b-albinea-albinea.it.html

### 28. Casale Hortensia Hospitalite de Charme
- **id:** `246575ae-eff0-49de-a8f5-c4caa2d2c80f`
- **source:** onboarding
- **slug:** `casale-hortensia-hospitalite-de-charme-albinea`
- **città:** Albinea
- **indirizzo:** Via Eduardo de Filippo, 16, 42123 Il Capriolo RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-hortensia-hospitalite-de-charme-albinea
- **sito:** http://www.casalehortensia.com/
- **Google Maps:** https://maps.google.com/?cid=8308161400419630287&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-hortensia-hospitalite-de-charme-albinea.it.html

### 29. Hotel Europa
- **id:** `b00bbfa7-8d22-47c2-ac50-e6744c4fcac2`
- **source:** onboarding
- **slug:** `hotel-europa-albinea`
- **città:** Albinea
- **indirizzo:** Viale Olimpia, 2, 42122 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-albinea
- **sito:** https://www.hoteleuropa.re.it/
- **Google Maps:** https://maps.google.com/?cid=9711170244660744274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-albinea.it.html

### 30. Hotel Italia
- **id:** `c48effb9-6592-4a91-afbd-b5eb9d64273b`
- **source:** onboarding
- **slug:** `hotel-italia-albinea`
- **città:** Albinea
- **indirizzo:** Via Bligny, 26, 42124 Reggio Emilia RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-albinea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11731843888571654256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-albinea.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

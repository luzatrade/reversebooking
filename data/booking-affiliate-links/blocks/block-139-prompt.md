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

## Batch 139 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Cort'E Accas
- **id:** `42d313a8-5742-43a7-91ac-0a97effa5cc5`
- **source:** onboarding
- **slug:** `residence-cort-e-accas-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Strada Comunale Sa Marina, 08042 Torre di Bari OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-cort-e-accas-bari-sardo
- **sito:** http://www.residencecorteaccas.it/
- **Google Maps:** https://maps.google.com/?cid=11082439788182024330&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-cort-e-accas-bari-sardo.it.html

### 2. Resort Baia Cea
- **id:** `54e288b5-e325-4dc0-b740-1e53bacc3440`
- **source:** onboarding
- **slug:** `resort-baia-cea-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Via del Muflone, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-baia-cea-bari-sardo
- **sito:** http://www.baiacea.com/
- **Google Maps:** https://maps.google.com/?cid=3082635747043177420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-baia-cea-bari-sardo.it.html

### 3. Sosta Camping Torre di Bari Sardo
- **id:** `95c24e25-4182-48f4-95f4-edf7bf9a5a0f`
- **source:** onboarding
- **slug:** `sosta-camping-torre-di-bari-sardo-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Strada Comunale Sa Marina, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sosta-camping-torre-di-bari-sardo-bari-sardo
- **sito:** http://www.campingtorredibarisardo.com/
- **Google Maps:** https://maps.google.com/?cid=8806594931648258413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sosta-camping-torre-di-bari-sardo-bari-sardo.it.html

### 4. Teku Boutique Hotel
- **id:** `d85bfd0f-b811-4d8f-b70d-4ac1425673e3`
- **source:** onboarding
- **slug:** `teku-boutique-hotel-bari-sardo`
- **città:** Bari Sardo
- **indirizzo:** Corso Vittorio Emanuele, 95, 08042 Bari Sardo OG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/teku-boutique-hotel-bari-sardo
- **sito:** https://www.tekuhotel.com/
- **Google Maps:** https://maps.google.com/?cid=14167900869804097965&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/teku-boutique-hotel-bari-sardo.it.html

### 5. Da Mimmo - Ristorante Pizzeria | Hotel Il Borghetto
- **id:** `1d27be0c-5510-4dad-994f-f76b4af83871`
- **source:** onboarding
- **slug:** `da-mimmo-ristorante-pizzeria-hotel-il-borghetto-bariano`
- **città:** Bariano
- **indirizzo:** Via Piave, 2, 24050 Bariano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-mimmo-ristorante-pizzeria-hotel-il-borghetto-bariano
- **sito:** http://www.ristorantepizzeriamimmobariano.com/
- **Google Maps:** https://maps.google.com/?cid=15348978323308903168&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-mimmo-ristorante-pizzeria-hotel-il-borghetto-bariano.it.html

### 6. Hotel il Borghetto
- **id:** `0d67d3bb-3358-4830-befa-63e98d4b6657`
- **source:** onboarding
- **slug:** `hotel-il-borghetto-bariano`
- **città:** Bariano
- **indirizzo:** Via Piave, 2, 24050 Bariano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-borghetto-bariano
- **sito:** http://www.ilborghetto-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=11596736523936967044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-borghetto-bariano.it.html

### 7. Agriturismo Corte Roeli
- **id:** `a204f1fa-c407-43ea-a94e-e73e8ca06afe`
- **source:** onboarding
- **slug:** `agriturismo-corte-roeli-baricella`
- **città:** Baricella
- **indirizzo:** Via Nazionale, 387 40051, 40051 Pegola BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-roeli-baricella
- **sito:** https://corteroeli.it/
- **Google Maps:** https://maps.google.com/?cid=10130675818365521343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-roeli-baricella.it.html

### 8. B&B Elena
- **id:** `2758a304-ecc9-48fe-86e7-affd9dd1ae95`
- **source:** onboarding
- **slug:** `b-b-elena-baricella`
- **città:** Baricella
- **indirizzo:** Via Roma, 17, 40051 Altedo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-elena-baricella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10881085430636277557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-elena-baricella.it.html

### 9. B&B House Garden Loft
- **id:** `27694147-d056-4811-a985-f4a86c9c4c1c`
- **source:** onboarding
- **slug:** `b-b-house-garden-loft-baricella`
- **città:** Baricella
- **indirizzo:** Via Europa, 55, 40052 Baricella BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-house-garden-loft-baricella
- **sito:** https://housegardenloft.com/
- **Google Maps:** https://maps.google.com/?cid=5110360022382406603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-house-garden-loft-baricella.it.html

### 10. bed and breakfast il giardino
- **id:** `4a326da6-6421-4414-8911-cb1f3bf6ca85`
- **source:** onboarding
- **slug:** `bed-and-breakfast-il-giardino-baricella`
- **città:** Baricella
- **indirizzo:** Via Savena Vecchia, 95, 40052 Baricella BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-il-giardino-baricella
- **sito:** http://www.bb-ilgiardino.it/
- **Google Maps:** https://maps.google.com/?cid=4535764471783616366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-il-giardino-baricella.it.html

### 11. Ca' di Luca B&B
- **id:** `40780e17-0587-41b3-863a-c29daf675fe8`
- **source:** onboarding
- **slug:** `ca-di-luca-b-b-baricella`
- **città:** Baricella
- **indirizzo:** Via Fratelli Cervi, 68 Fraz, 40061 Cà Dé Fabbri BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-di-luca-b-b-baricella
- **sito:** http://www.cadiluca.com/
- **Google Maps:** https://maps.google.com/?cid=15013972292358300358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-di-luca-b-b-baricella.it.html

### 12. Casa Armonia Affittacamere
- **id:** `2debf0c1-4d7b-403a-8908-a34de488b5d4`
- **source:** onboarding
- **slug:** `casa-armonia-affittacamere-baricella`
- **città:** Baricella
- **indirizzo:** Via del Parco, 8, 40015 San Venanzio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-armonia-affittacamere-baricella
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12960520964102703377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-armonia-affittacamere-baricella.it.html

### 13. Casa Nives
- **id:** `7bbec63d-d318-4fbc-81fc-6412eb95caa0`
- **source:** onboarding
- **slug:** `casa-nives-baricella`
- **città:** Baricella
- **indirizzo:** Via G. Setti, 133/PIANO TERRA, 40018 Maccaretolo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-nives-baricella
- **sito:** http://casa-nives.com.es/
- **Google Maps:** https://maps.google.com/?cid=5963038335589926323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-nives-baricella.it.html

### 14. Hotel Paradiso Altedo
- **id:** `d1bc1f13-2535-42ea-9def-99b81609ce47`
- **source:** onboarding
- **slug:** `hotel-paradiso-altedo-baricella`
- **città:** Baricella
- **indirizzo:** Via Nazionale, 166/A, 40051 Altedo BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-altedo-baricella
- **sito:** http://www.hotelparadisoaltedo.it/
- **Google Maps:** https://maps.google.com/?cid=8281299817407251703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-altedo-baricella.it.html

### 15. "Zia Sisina" - Dimora Storica
- **id:** `b4f6e774-d706-4bf2-9b8b-24178836d1df`
- **source:** onboarding
- **slug:** `zia-sisina-dimora-storica-barile`
- **città:** Barile
- **indirizzo:** Corso Vittorio Emanuele, 41, 85022 Barile PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zia-sisina-dimora-storica-barile
- **sito:** https://my.matterport.com/show/?m=U9b1zHt16S3
- **Google Maps:** https://maps.google.com/?cid=121152103732211669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zia-sisina-dimora-storica-barile.it.html

### 16. Agriturismo Carpe Diem
- **id:** `f46f7a5d-c586-4a9e-94aa-c9d7e0a8ac42`
- **source:** onboarding
- **slug:** `agriturismo-carpe-diem-barile`
- **città:** Barile
- **indirizzo:** 85029 Boreano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-carpe-diem-barile
- **sito:** https://agriturismo-carpe-diem.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=5265164274902196660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-carpe-diem-barile.it.html

### 17. Agriturismo Il Casale dell'Acqua Rossa
- **id:** `8642eea2-3897-4aa6-97f6-4abbd0540ae1`
- **source:** onboarding
- **slug:** `agriturismo-il-casale-dell-acqua-rossa-barile`
- **città:** Barile
- **indirizzo:** Via Monticchio Sgarroni, snc, 85028 Rionero in Vulture PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-casale-dell-acqua-rossa-barile
- **sito:** http://www.casaleacquarossa.it/
- **Google Maps:** https://maps.google.com/?cid=10704818002106149992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-casale-dell-acqua-rossa-barile.it.html

### 18. ALLEGROFRANCO B&B
- **id:** `463cd34b-e999-42df-bc57-793a7a7af58a`
- **source:** onboarding
- **slug:** `allegrofranco-b-b-barile`
- **città:** Barile
- **indirizzo:** Via Belgio, 3, 85022 Barile PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/allegrofranco-b-b-barile
- **sito:** http://www.aglianicodelvulture.it/
- **Google Maps:** https://maps.google.com/?cid=5562918127697927815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/allegrofranco-b-b-barile.it.html

### 19. Nel Giardino di Ester Bed and Breakfast
- **id:** `80a80315-89a2-4002-9f0f-d5f4262c35bf`
- **source:** onboarding
- **slug:** `nel-giardino-di-ester-bed-and-breakfast-barile`
- **città:** Barile
- **indirizzo:** Corso Alcide De Gasperi, 70, 85022 Barile PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-giardino-di-ester-bed-and-breakfast-barile
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12804250961019308355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-giardino-di-ester-bed-and-breakfast-barile.it.html

### 20. Residence Old Stories
- **id:** `aab3e529-7b6c-4a0e-948e-f3b7aac705d5`
- **source:** onboarding
- **slug:** `residence-old-stories-barile`
- **città:** Barile
- **indirizzo:** Strada Provinciale Ex S. S., 93, 85022 Barile PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-old-stories-barile
- **sito:** https://www.residenceoldstories.it/
- **Google Maps:** https://maps.google.com/?cid=15576117182559695953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-old-stories-barile.it.html

### 21. Albergo Ristorante Monte Selva
- **id:** `c8df4d9f-94d5-4803-ab98-b2041550c7bc`
- **source:** onboarding
- **slug:** `albergo-ristorante-monte-selva-barisciano`
- **città:** Barisciano
- **indirizzo:** SS. 17 Km 53, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-monte-selva-barisciano
- **sito:** http://www.albergomonteselva.it/
- **Google Maps:** https://maps.google.com/?cid=12789823477705432772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-monte-selva-barisciano.it.html

### 22. alloggio taddei
- **id:** `73b55183-0e5c-46b3-a31e-9acdf2963750`
- **source:** onboarding
- **slug:** `alloggio-taddei-barisciano`
- **città:** Barisciano
- **indirizzo:** S.da Provinciale Barisciano Caste de Monte, 5, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-taddei-barisciano
- **sito:** https://taddei.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=13412963034520595573&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-taddei-barisciano.it.html

### 23. B&B A casa di Emy
- **id:** `70e5db0a-faeb-4b8b-a4de-c5832bad599b`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-emy-barisciano`
- **città:** Barisciano
- **indirizzo:** strada Provinciale per castel del monte 66, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-emy-barisciano
- **sito:** http://www.acasadiemy.it/
- **Google Maps:** https://maps.google.com/?cid=14763826972884239160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-emy-barisciano.it.html

### 24. B&B Dimora Belvedere
- **id:** `754cb479-aa42-46e5-8011-7ccbaad3a987`
- **source:** onboarding
- **slug:** `b-b-dimora-belvedere-barisciano`
- **città:** Barisciano
- **indirizzo:** Via Belvedere, 12, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-belvedere-barisciano
- **sito:** https://lodgeworldit.top/bbdimora187
- **Google Maps:** https://maps.google.com/?cid=3698310865118996731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-belvedere-barisciano.it.html

### 25. Bed e Breakfast LA DOTE
- **id:** `e39fac50-67ea-40a8-819d-36395c172238`
- **source:** onboarding
- **slug:** `bed-e-breakfast-la-dote-barisciano`
- **città:** Barisciano
- **indirizzo:** Piazza Cristoforo Colombo, 12, 67020 Santo Stefano di Sessanio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-e-breakfast-la-dote-barisciano
- **sito:** https://travelandstay.eu/bnb-la-dote-santo-stefano-di-sessanio/
- **Google Maps:** https://maps.google.com/?cid=8312130691161982686&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-e-breakfast-la-dote-barisciano.it.html

### 26. Casa Guerrino
- **id:** `7e7513b0-3a14-4de8-a4a1-d35ae6caf3fd`
- **source:** onboarding
- **slug:** `casa-guerrino-barisciano`
- **città:** Barisciano
- **indirizzo:** Via delle Aie, 67100 Bazzano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-guerrino-barisciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15381212223287444371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-guerrino-barisciano.it.html

### 27. Convento di San Colombo B&B - Dimora Storica
- **id:** `a67d5554-be12-4b19-9aa0-e525c49869d1`
- **source:** onboarding
- **slug:** `convento-di-san-colombo-b-b-dimora-storica-barisciano`
- **città:** Barisciano
- **indirizzo:** Strada Provinciale km 4,200, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/convento-di-san-colombo-b-b-dimora-storica-barisciano
- **sito:** http://www.conventodisancolombo.it/
- **Google Maps:** https://maps.google.com/?cid=15868298991764513897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/convento-di-san-colombo-b-b-dimora-storica-barisciano.it.html

### 28. La Bifora e Le Lune
- **id:** `b0616652-3d26-462a-bca6-399b6c0699b5`
- **source:** onboarding
- **slug:** `la-bifora-e-le-lune-barisciano`
- **città:** Barisciano
- **indirizzo:** Vico sotto gli archi, Parcheggio, Piazza della Giudea, 5, 67020 Santo Stefano di Sessanio AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bifora-e-le-lune-barisciano
- **sito:** https://labiforalelune.com/
- **Google Maps:** https://maps.google.com/?cid=1998623381991281174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bifora-e-le-lune-barisciano.it.html

### 29. La Dimora di Ziella
- **id:** `bc79c525-4f10-4a60-82de-74066d9e67ce`
- **source:** onboarding
- **slug:** `la-dimora-di-ziella-barisciano`
- **città:** Barisciano
- **indirizzo:** Via Parisse, 3, 67021 Barisciano AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-ziella-barisciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11106322480351311789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-ziella-barisciano.it.html

### 30. La Villetta - Food & Drink - Rooms for Rent
- **id:** `335e3a3a-6129-4715-bae6-eeb3f572f7c7`
- **source:** onboarding
- **slug:** `la-villetta-food-drink-rooms-for-rent-barisciano`
- **città:** Barisciano
- **indirizzo:** Fonte Cerreto, 67100 Assergi AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villetta-food-drink-rooms-for-rent-barisciano
- **sito:** http://www.lavillettaaq.it/
- **Google Maps:** https://maps.google.com/?cid=2638973301906152397&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villetta-food-drink-rooms-for-rent-barisciano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

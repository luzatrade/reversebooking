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

## Batch 630 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Smart Hotel King, by R Collection Hotels
- **id:** `b30f19d8-d6e8-4d96-a8f6-8783df54940e`
- **source:** onboarding
- **slug:** `smart-hotel-king-by-r-collection-hotels-varedo`
- **città:** Varedo
- **indirizzo:** Via Varese, 5, 20814 Varedo MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/smart-hotel-king-by-r-collection-hotels-varedo
- **sito:** http://www.hotel-king.it/
- **Google Maps:** https://maps.google.com/?cid=12637319035812438684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/smart-hotel-king-by-r-collection-hotels-varedo.it.html

### 2. Albergo Ristorante Pizzeria del Sole
- **id:** `5007fa65-1f4e-4d4f-9bfe-f43fbbb471ee`
- **source:** onboarding
- **slug:** `albergo-ristorante-pizzeria-del-sole-varenna`
- **città:** Varenna
- **indirizzo:** P.za S. Giorgio, 17, 23829 Varenna LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-pizzeria-del-sole-varenna
- **sito:** http://www.solevarenna.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=5541201374828526231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-pizzeria-del-sole-varenna.it.html

### 3. Al Nifontano B&B
- **id:** `9fa6ba31-68a2-4b84-9bd0-d2294082c8bc`
- **source:** onboarding
- **slug:** `al-nifontano-b-b-varese`
- **città:** Varese
- **indirizzo:** Via Giuseppe Rovani, 24, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-nifontano-b-b-varese
- **sito:** http://www.alnifontano.it/
- **Google Maps:** https://maps.google.com/?cid=15796067639277024010&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-nifontano-b-b-varese.it.html

### 4. Albergo Crystal
- **id:** `6f762073-ae28-427e-b34e-f534edeee775`
- **source:** onboarding
- **slug:** `albergo-crystal-varese`
- **città:** Varese
- **indirizzo:** Via Giuseppe Speroni, 10, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-crystal-varese
- **sito:** http://www.crystalvarese.it/
- **Google Maps:** https://maps.google.com/?cid=14575064247899440011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-crystal-varese.it.html

### 5. Albergo Sacro Monte Varese
- **id:** `7525ef5b-f4be-40b3-b1dd-ea007acc6e44`
- **source:** onboarding
- **slug:** `albergo-sacro-monte-varese-varese`
- **città:** Varese
- **indirizzo:** Via Bianchi Salvatore, 5, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sacro-monte-varese-varese
- **sito:** http://www.hotelsacromonte.it/
- **Google Maps:** https://maps.google.com/?cid=9322404472848544812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sacro-monte-varese-varese.it.html

### 6. Art Hotel
- **id:** `f2169656-6c16-4a4c-afae-40d2a6e4547e`
- **source:** onboarding
- **slug:** `art-hotel-varese`
- **città:** Varese
- **indirizzo:** Viale Padre G. B. Aguggiari, 26, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/art-hotel-varese
- **sito:** http://www.arthotelvarese.it/
- **Google Maps:** https://maps.google.com/?cid=8722166753272986298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/art-hotel-varese.it.html

### 7. B&B Villa Adele
- **id:** `85518665-de96-4e22-85d5-32449aef454e`
- **source:** onboarding
- **slug:** `b-b-villa-adele-varese`
- **città:** Varese
- **indirizzo:** Via Monguelfo, 1, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-adele-varese
- **sito:** https://bbvillaadele.com/
- **Google Maps:** https://maps.google.com/?cid=3677885354736132095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-adele-varese.it.html

### 8. B&B Villa Adriana Varese
- **id:** `26d574dd-6847-4e64-9fef-d1a6f656c78d`
- **source:** onboarding
- **slug:** `b-b-villa-adriana-varese-varese`
- **città:** Varese
- **indirizzo:** Via Virgilio, 59, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-adriana-varese-varese
- **sito:** https://www.villaadriana.eu/
- **Google Maps:** https://maps.google.com/?cid=4584589833829408292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-adriana-varese-varese.it.html

### 9. BB Cadore Casa Vacanza
- **id:** `dae504b4-973e-4a13-99b7-c50fe08be4c4`
- **source:** onboarding
- **slug:** `bb-cadore-casa-vacanza-varese`
- **città:** Varese
- **indirizzo:** Via Lazio, 6, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bb-cadore-casa-vacanza-varese
- **sito:** http://www.bbcadorevarese.com/
- **Google Maps:** https://maps.google.com/?cid=3399202394478056764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bb-cadore-casa-vacanza-varese.it.html

### 10. BelSorrisoVarese - Boutique Hotel & Residence
- **id:** `8699e9ff-e754-4128-82ce-5a31512ea5ab`
- **source:** onboarding
- **slug:** `belsorrisovarese-boutique-hotel-residence-varese`
- **città:** Varese
- **indirizzo:** Piazza Biroldi, 8, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belsorrisovarese-boutique-hotel-residence-varese
- **sito:** http://www.belsorrisovarese.it/
- **Google Maps:** https://maps.google.com/?cid=4209294824089104536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belsorrisovarese-boutique-hotel-residence-varese.it.html

### 11. Bis Hotel Varese
- **id:** `6724ac27-ce49-46fb-a416-a3215461c53b`
- **source:** onboarding
- **slug:** `bis-hotel-varese-albiolo`
- **città:** Varese
- **indirizzo:** Via Franco Ossola, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bis-hotel-varese-albiolo
- **sito:** http://www.bishotelvarese.it/
- **Google Maps:** https://maps.google.com/?cid=5228200232956506851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bis-hotel-varese-albiolo.it.html

### 12. CAPOLAGO HOTEL
- **id:** `cf758468-e550-4500-bb38-0ff1d3af346b`
- **source:** onboarding
- **slug:** `capolago-hotel-varese`
- **città:** Varese
- **indirizzo:** Via per Bodio, 74, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/capolago-hotel-varese
- **sito:** http://www.capolago.it/
- **Google Maps:** https://maps.google.com/?cid=15430122540132128024&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/capolago-hotel-varese.it.html

### 13. CASA LORY
- **id:** `979bb6f9-a146-4491-b330-ffe0e0ac4d3f`
- **source:** onboarding
- **slug:** `casa-lory-varese`
- **città:** Varese
- **indirizzo:** Via Alfredo Oriani, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lory-varese
- **sito:** http://www.casalory.it/
- **Google Maps:** https://maps.google.com/?cid=7233240771862414308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lory-varese.it.html

### 14. Goccia d'oro Ranch
- **id:** `9cde7520-0f39-432e-8195-6538ec3a5d10`
- **source:** onboarding
- **slug:** `goccia-d-oro-ranch-varese`
- **città:** Varese
- **indirizzo:** Via Cervinia, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/goccia-d-oro-ranch-varese
- **sito:** http://www.agriturismovarese.it/
- **Google Maps:** https://maps.google.com/?cid=14184472131735856017&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/goccia-d-oro-ranch-varese.it.html

### 15. Hotel Europa
- **id:** `11e414d6-e64d-46c7-b1bf-60bc89c92f81`
- **source:** onboarding
- **slug:** `hotel-europa-varese`
- **città:** Varese
- **indirizzo:** Piazza Cesare Beccaria, 1, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-varese
- **sito:** http://www.hoteleuropavarese.it/
- **Google Maps:** https://maps.google.com/?cid=4526724809079386076&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-varese.it.html

### 16. Hotel Stelvio
- **id:** `1156bad0-ecbf-493c-aa54-81675b5ffa0d`
- **source:** onboarding
- **slug:** `hotel-stelvio-varese`
- **città:** Varese
- **indirizzo:** Via Tonale, 10, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stelvio-varese
- **sito:** http://www.hotelstelvio.com/
- **Google Maps:** https://maps.google.com/?cid=16174554195079233230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stelvio-varese.it.html

### 17. I Palazzi - Palace Grand Hotel Varese
- **id:** `3887f862-b1de-41d1-99d3-3e94e9b3d67e`
- **source:** onboarding
- **slug:** `i-palazzi-palace-grand-hotel-varese-varese`
- **città:** Varese
- **indirizzo:** Via Manara Luciano, 11, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-palazzi-palace-grand-hotel-varese-varese
- **sito:** https://www.palacevarese.com/
- **Google Maps:** https://maps.google.com/?cid=16494497057101625604&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-palazzi-palace-grand-hotel-varese-varese.it.html

### 18. Il Rifugio degli Artisti B&B
- **id:** `c913062f-5fc3-4b73-b507-0a616846b0b6`
- **source:** onboarding
- **slug:** `il-rifugio-degli-artisti-b-b-varese`
- **città:** Varese
- **indirizzo:** Viale S. Pedrino, 21, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-rifugio-degli-artisti-b-b-varese
- **sito:** https://www.facebook.com/ilRifugioDegliArtistiVarese/
- **Google Maps:** https://maps.google.com/?cid=1786060881979109825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-rifugio-degli-artisti-b-b-varese.it.html

### 19. Invilla Bnb
- **id:** `5944ccf8-b116-40bb-ae33-6711a0ce3e0e`
- **source:** onboarding
- **slug:** `invilla-bnb-varese`
- **città:** Varese
- **indirizzo:** Via Monastero Vecchio, 12, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/invilla-bnb-varese
- **sito:** http://www.invilla-bnb.com/
- **Google Maps:** https://maps.google.com/?cid=18121996629696433222&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/invilla-bnb-varese.it.html

### 20. Ristorante Hotel Colonne
- **id:** `83cdade3-b7ce-4f05-811b-93a08d2f07bd`
- **source:** onboarding
- **slug:** `ristorante-hotel-colonne-varese`
- **città:** Varese
- **indirizzo:** Via Fincarà, 37, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-colonne-varese
- **sito:** http://www.albergocolonne.it/
- **Google Maps:** https://maps.google.com/?cid=12031325559959260631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-colonne-varese.it.html

### 21. Vecchia Riva | Hotel e Ristorante
- **id:** `04c93622-a50b-42dd-af6c-e8aa0f817c81`
- **source:** onboarding
- **slug:** `vecchia-riva-hotel-e-ristorante-varese`
- **città:** Varese
- **indirizzo:** Via Giovanni Macchi, 146, 21100 Varese VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vecchia-riva-hotel-e-ristorante-varese
- **sito:** http://www.vecchiariva.com/
- **Google Maps:** https://maps.google.com/?cid=2678772564191239307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vecchia-riva-hotel-e-ristorante-varese.it.html

### 22. Albergo Ristorante Amici
- **id:** `d1b1de7d-4f3b-478d-8eea-427613fd9f06`
- **source:** onboarding
- **slug:** `albergo-ristorante-amici-bedonia`
- **città:** Varese Ligure
- **indirizzo:** Via Maurizio Caranza, 33, 19028 Varese Ligure SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-amici-bedonia
- **sito:** http://www.albergoamici.it/
- **Google Maps:** https://maps.google.com/?cid=14240727929470929937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-amici-bedonia.it.html

### 23. Antica Osteria La Colomba
- **id:** `39d79f15-73d0-45e7-930c-4f95e5824408`
- **source:** onboarding
- **slug:** `antica-osteria-la-colomba-varsi`
- **città:** Varsi
- **indirizzo:** Località Tolarolo, 206, 43049 Varsi PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-osteria-la-colomba-varsi
- **sito:** https://www.lacolombahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13882773928322164513&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-osteria-la-colomba-varsi.it.html

### 24. Agriturismo Cascina Lella
- **id:** `4d62433e-b326-4dcb-a45b-b9feae6090be`
- **source:** onboarding
- **slug:** `agriturismo-cascina-lella-varzi`
- **città:** Varzi
- **indirizzo:** loc. Lella, 7, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-lella-varzi
- **sito:** https://agriturismocascinalella.it/
- **Google Maps:** https://maps.google.com/?cid=4745387404396883796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-lella-varzi.it.html

### 25. Agriturismo Le Fragranze
- **id:** `c9133090-87df-4642-81c8-82a0bff89ffb`
- **source:** onboarding
- **slug:** `agriturismo-le-fragranze-varzi`
- **città:** Varzi
- **indirizzo:** Località Gabardina, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-fragranze-varzi
- **sito:** http://www.lefragranze.it/
- **Google Maps:** https://maps.google.com/?cid=16545480722105824276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-fragranze-varzi.it.html

### 26. Bed and Breakfast Balli coi Lupi
- **id:** `0eea90fb-cba5-499b-8242-6bfc1f8770e8`
- **source:** onboarding
- **slug:** `bed-and-breakfast-balli-coi-lupi-varzi`
- **città:** Varzi
- **indirizzo:** Fraz. Santa Cristina, 17/B, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-balli-coi-lupi-varzi
- **sito:** http://bed-and-breakfast-balli-coi-lupi.org.es/
- **Google Maps:** https://maps.google.com/?cid=7738451998580320157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-balli-coi-lupi-varzi.it.html

### 27. I Cappuccini Wellness
- **id:** `70fc6426-f9bb-49bb-8cc8-60f7e44d3605`
- **source:** onboarding
- **slug:** `i-cappuccini-wellness-albera-ligure`
- **città:** Varzi
- **indirizzo:** Via Alcide de Gasperi, 3, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-cappuccini-wellness-albera-ligure
- **sito:** https://icappucciniwellness.it/
- **Google Maps:** https://maps.google.com/?cid=11496956711309656505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-cappuccini-wellness-albera-ligure.it.html

### 28. La Corte Di Nando
- **id:** `e39228cd-fcea-4782-b37e-a9a160ee09d2`
- **source:** onboarding
- **slug:** `la-corte-di-nando-albera-ligure`
- **città:** Varzi
- **indirizzo:** SP186, 8, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-nando-albera-ligure
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10329869966434321408&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-nando-albera-ligure.it.html

### 29. Le Cicale Locanda Bottega Degusteria
- **id:** `1d546b2e-50b0-426b-b974-22e9593cd5e9`
- **source:** onboarding
- **slug:** `le-cicale-locanda-bottega-degusteria-varzi`
- **città:** Varzi
- **indirizzo:** Piazza della Fiera, 1, 27057 Varzi PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cicale-locanda-bottega-degusteria-varzi
- **sito:** http://www.locandalecicale.it/
- **Google Maps:** https://maps.google.com/?cid=16957705558775557307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cicale-locanda-bottega-degusteria-varzi.it.html

### 30. B&B Alpe Veglia
- **id:** `fffe03f9-649b-428d-9b31-558f077179df`
- **source:** onboarding
- **slug:** `b-b-alpe-veglia-varzo`
- **città:** Varzo
- **indirizzo:** Via Colla, 57, 28868 Varzo VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alpe-veglia-varzo
- **sito:** http://alpe-veglia.org.es/
- **Google Maps:** https://maps.google.com/?cid=5736698569286554254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alpe-veglia-varzo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

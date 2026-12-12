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

## Batch 602 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Martina
- **id:** `068e1975-b5e3-4d6c-842a-dcb45fd8df47`
- **source:** onboarding
- **slug:** `b-b-martina-taormina`
- **città:** Taormina
- **indirizzo:** Via Porta Pasquale, 12, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-martina-taormina
- **sito:** https://martina.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=4424185397471048401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-martina-taormina.it.html

### 2. B&B Odeon
- **id:** `5d746c0d-6251-463f-9614-37e5d23c9bf0`
- **source:** onboarding
- **slug:** `b-b-odeon-taormina`
- **città:** Taormina
- **indirizzo:** Salita Giafari, 13, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-odeon-taormina
- **sito:** https://odeon.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=6901193909623851159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-odeon-taormina.it.html

### 3. B&B Santa Lucia
- **id:** `101d0ee3-9b1b-47cd-ae24-0f49acfe183e`
- **source:** onboarding
- **slug:** `b-b-santa-lucia-taormina`
- **città:** Taormina
- **indirizzo:** Via Cagli Corrado, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santa-lucia-taormina
- **sito:** https://sites.google.com/view/santaluciataormina/home-page
- **Google Maps:** https://maps.google.com/?cid=8884765899332251521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santa-lucia-taormina.it.html

### 4. B&B Villa Magnolia Taormina
- **id:** `e32d0311-6b41-4cce-ba86-c075c0e6552e`
- **source:** onboarding
- **slug:** `b-b-villa-magnolia-taormina-calatabiano`
- **città:** Taormina
- **indirizzo:** V.le dei Giardini, 15, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-magnolia-taormina-calatabiano
- **sito:** https://beb.it/villamagnolia/it/
- **Google Maps:** https://maps.google.com/?cid=9587779811921881572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-magnolia-taormina-calatabiano.it.html

### 5. B&B Villa Sara
- **id:** `6a497717-ccbe-423b-9ed9-5a962d972bf9`
- **source:** onboarding
- **slug:** `b-b-villa-sara-taormina`
- **città:** Taormina
- **indirizzo:** Via Leonardo Da Vinci, 55, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-sara-taormina
- **sito:** https://www.taorminahotels.net/villa-sara.en.html
- **Google Maps:** https://maps.google.com/?cid=2898517554678937874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-sara-taormina.it.html

### 6. Bed & Breakfast AGON TAORMINA
- **id:** `923fcf26-991e-473c-9bb9-84954ee4e82f`
- **source:** onboarding
- **slug:** `bed-breakfast-agon-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Nazionale, 48, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-agon-taormina-taormina
- **sito:** http://www.bbagontaormina.it/
- **Google Maps:** https://maps.google.com/?cid=11983795057124051631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-agon-taormina-taormina.it.html

### 7. Bed And Breakfast Josepha
- **id:** `00d42178-2e07-4d3b-897f-144e2036b0f3`
- **source:** onboarding
- **slug:** `bed-and-breakfast-josepha-taormina`
- **città:** Taormina
- **indirizzo:** Vico Zecca, 31, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-josepha-taormina
- **sito:** https://42do.it/bnb-josepha/2022/
- **Google Maps:** https://maps.google.com/?cid=7152658222352968457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-josepha-taormina.it.html

### 8. Bed and Breakfast Rosangela
- **id:** `a37145d2-8d15-4d0b-9166-4d39b64ca407`
- **source:** onboarding
- **slug:** `bed-and-breakfast-rosangela-taormina`
- **città:** Taormina
- **indirizzo:** Via Francesco Atenasio, 28/C, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-rosangela-taormina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6004161149790703382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-rosangela-taormina.it.html

### 9. Belmond Grand Hotel Timeo
- **id:** `6a259b38-465f-49d9-b289-373167021b0d`
- **source:** onboarding
- **slug:** `belmond-grand-hotel-timeo-taormina`
- **città:** Taormina
- **indirizzo:** Piazza Vittorio Emanuele 28, 98039 Taormina (ME), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belmond-grand-hotel-timeo-taormina
- **sito:** https://www.belmond.com/hotels/europe/italy/taormina/belmond-grand-hotel-timeo/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Belmond%20Grand%20Hotel%20Timeo%20Piazza%20Vittorio%20Emanuele%2028%2C%2098039%20Taormina%20(ME)%2C%20Italia
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belmond-grand-hotel-timeo-taormina.it.html

### 10. Casa Turchetti - Boutique B&B in Taormina - Maison de Charme
- **id:** `607e8ffb-4706-4414-8083-23eca4f096a8`
- **source:** onboarding
- **slug:** `casa-turchetti-boutique-b-b-in-taormina-maison-d-taormina`
- **città:** Taormina
- **indirizzo:** Salita dei Gracchi, n° 18/20, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-turchetti-boutique-b-b-in-taormina-maison-d-taormina
- **sito:** http://www.casaturchetti.com/
- **Google Maps:** https://maps.google.com/?cid=6736927010103459218&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-turchetti-boutique-b-b-in-taormina-maison-d-taormina.it.html

### 11. Corvaja Inn Hotel Taormina
- **id:** `b8651f9e-e696-42db-a5dc-c44c6d90ec5b`
- **source:** onboarding
- **slug:** `corvaja-inn-hotel-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Corso Umberto, 19, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corvaja-inn-hotel-taormina-taormina
- **sito:** http://www.corvajainn.com/
- **Google Maps:** https://maps.google.com/?cid=1048008974466142706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corvaja-inn-hotel-taormina-taormina.it.html

### 12. Hotel Condor Taormina
- **id:** `2b150ac1-478c-4a0b-9449-592c78206aa4`
- **source:** onboarding
- **slug:** `hotel-condor-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Dietro Cappuccini, 25, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-condor-taormina-taormina
- **sito:** http://www.condorhotel.com/
- **Google Maps:** https://maps.google.com/?cid=2451611221841095167&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-condor-taormina-taormina.it.html

### 13. Hotel Il Piccolo Giardino
- **id:** `5df8cb89-d705-4bb8-a9f1-e5a30f85a06c`
- **source:** onboarding
- **slug:** `hotel-il-piccolo-giardino-taormina`
- **città:** Taormina
- **indirizzo:** Salita Lucio Denti, 4, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-piccolo-giardino-taormina
- **sito:** https://www.ilpiccologiardino.it/
- **Google Maps:** https://maps.google.com/?cid=13789615803044065999&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-piccolo-giardino-taormina.it.html

### 14. Hotel Méditerranée
- **id:** `8f28cd6e-ab0d-426c-a69c-4b0cd7322076`
- **source:** onboarding
- **slug:** `hotel-mediterranee-taormina`
- **città:** Taormina
- **indirizzo:** Via Circonvallazione, 61, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mediterranee-taormina
- **sito:** http://www.taorminahotels.com/
- **Google Maps:** https://maps.google.com/?cid=10784266632337869533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mediterranee-taormina.it.html

### 15. Hotel Soleado
- **id:** `a26a7a0f-d40f-40af-bcb6-670435146a19`
- **source:** onboarding
- **slug:** `hotel-soleado-taormina`
- **città:** Taormina
- **indirizzo:** Via Dietro Cappuccini, 41, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-soleado-taormina
- **sito:** http://www.hotelsoleado.com/
- **Google Maps:** https://maps.google.com/?cid=3189401862258953986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-soleado-taormina.it.html

### 16. Hotel Villa Astoria
- **id:** `71710f09-384e-4442-b099-141bd4a77504`
- **source:** onboarding
- **slug:** `hotel-villa-astoria-taormina`
- **città:** Taormina
- **indirizzo:** Via Luigi Pirandello, 38, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-astoria-taormina
- **sito:** http://www.villastoriataormina.com/
- **Google Maps:** https://maps.google.com/?cid=12661233185459044839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-astoria-taormina.it.html

### 17. Hotel Villa Chiara B&B - Taormina Centro
- **id:** `ee88a10a-4555-410d-bbc3-c0fc300b8c0b`
- **source:** onboarding
- **slug:** `hotel-villa-chiara-b-b-taormina-centro-taormina`
- **città:** Taormina
- **indirizzo:** Via Don Giovanni Bosco, 10 B, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-chiara-b-b-taormina-centro-taormina
- **sito:** https://www.villachiarataormina.com/
- **Google Maps:** https://maps.google.com/?cid=14495361048943160131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-chiara-b-b-taormina-centro-taormina.it.html

### 18. Hotel Villa Greta
- **id:** `51af6857-98aa-49f2-bbbe-a028c036eccb`
- **source:** onboarding
- **slug:** `hotel-villa-greta-taormina`
- **città:** Taormina
- **indirizzo:** Via Leonardo Da Vinci, 46, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-greta-taormina
- **sito:** https://www.villagreta.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=10400503728622696340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-greta-taormina.it.html

### 19. Hotel Villa Nettuno
- **id:** `b659283f-ff11-4d81-9827-c1eee664d2e5`
- **source:** onboarding
- **slug:** `hotel-villa-nettuno-taormina`
- **città:** Taormina
- **indirizzo:** Via Luigi Pirandello, 33, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-nettuno-taormina
- **sito:** http://www.hotelvillanettuno.it/
- **Google Maps:** https://maps.google.com/?cid=17530405999116080075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-nettuno-taormina.it.html

### 20. Laboratorio Gourmet presso Agriturismo Terrenia
- **id:** `00468165-ce5b-48d6-b129-f8cbb40f57ba`
- **source:** onboarding
- **slug:** `laboratorio-gourmet-presso-agriturismo-terrenia-calatabiano`
- **città:** Taormina
- **indirizzo:** Via Santa Filomena, 28/30, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/laboratorio-gourmet-presso-agriturismo-terrenia-calatabiano
- **sito:** https://www.agriturismoterrenia.it/it/
- **Google Maps:** https://maps.google.com/?cid=6005651870182125409&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/laboratorio-gourmet-presso-agriturismo-terrenia-calatabiano.it.html

### 21. Lady Hill B&B - Taormina
- **id:** `dba7763e-b18e-491c-8603-2f89b122d3d9`
- **source:** onboarding
- **slug:** `lady-hill-b-b-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Luigi Pirandello, 75, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lady-hill-b-b-taormina-taormina
- **sito:** https://www.ladyhilltaormina.it/
- **Google Maps:** https://maps.google.com/?cid=10162291059565583581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lady-hill-b-b-taormina-taormina.it.html

### 22. Luxury Suite terrazze e vista mare
- **id:** `5c5f3cf8-4179-4c90-97f3-4e22ee929074`
- **source:** onboarding
- **slug:** `luxury-suite-terrazze-e-vista-mare-taormina`
- **città:** Taormina
- **indirizzo:** Via Branco, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-suite-terrazze-e-vista-mare-taormina
- **sito:** https://terrazze-mare.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=16643284656849664489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-suite-terrazze-e-vista-mare-taormina.it.html

### 23. Maison Blanche Taormina Luxury B&B
- **id:** `694c6865-13ac-4acf-b391-e6bb0cb152f9`
- **source:** onboarding
- **slug:** `maison-blanche-taormina-luxury-b-b-taormina`
- **città:** Taormina
- **indirizzo:** Via Luigi Pirandello, 70, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-blanche-taormina-luxury-b-b-taormina
- **sito:** https://www.maisonblanchetaormina.com/
- **Google Maps:** https://maps.google.com/?cid=13823779014005142385&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-blanche-taormina-luxury-b-b-taormina.it.html

### 24. MORFEO Bed and Breakfast
- **id:** `a3fe7419-3ee4-45d3-84cb-2da2017c0de1`
- **source:** onboarding
- **slug:** `morfeo-bed-and-breakfast-taormina`
- **città:** Taormina
- **indirizzo:** Traversa A di, Via Leonardo Da Vinci, 9, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morfeo-bed-and-breakfast-taormina
- **sito:** http://www.morfeo-taormina.com/
- **Google Maps:** https://maps.google.com/?cid=3585491107606956922&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morfeo-bed-and-breakfast-taormina.it.html

### 25. Panoramic Hotel
- **id:** `115bf399-a349-442a-9c45-eed108522155`
- **source:** onboarding
- **slug:** `panoramic-hotel-taormina`
- **città:** Taormina
- **indirizzo:** Via Nazionale, 196b, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/panoramic-hotel-taormina
- **sito:** http://www.panoramictaormina.it/?utm_source=google&utm_medium=organic&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=16252326534302572549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/panoramic-hotel-taormina.it.html

### 26. San Domenico Palace, Taormina
- **id:** `d8168e6b-7b9f-4fcd-9933-499added07d2`
- **source:** onboarding
- **slug:** `san-domenico-palace-taormina`
- **città:** Taormina
- **indirizzo:** Via San Domenico 5, 98039 Taormina (ME), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-domenico-palace-taormina
- **sito:** https://www.fourseasons.com/taormina
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJ5Q5Gf_k3KhMRgL_vWqFpYg
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-domenico-palace-taormina.it.html

### 27. Sicily in Love
- **id:** `9fc736ee-843c-4672-8f77-9b316eba8e15`
- **source:** onboarding
- **slug:** `sicily-in-love-taormina`
- **città:** Taormina
- **indirizzo:** Via degli Ulivi, 3, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicily-in-love-taormina
- **sito:** http://www.sicilyinlove.it/
- **Google Maps:** https://maps.google.com/?cid=17983792176798071725&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicily-in-love-taormina.it.html

### 28. Sicitaly Taormina
- **id:** `b6dec97c-e97a-4584-bb46-cd0f5d638539`
- **source:** onboarding
- **slug:** `sicitaly-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Roberto Rimini, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sicitaly-taormina-taormina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14184458764948773446&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sicitaly-taormina-taormina.it.html

### 29. Splendid Hotel Taormina
- **id:** `d05d1de9-4cd0-4ce2-8ef9-30e2fb08cc2d`
- **source:** onboarding
- **slug:** `splendid-hotel-taormina-taormina`
- **città:** Taormina
- **indirizzo:** Via Dietro Cappuccini, 10, 98039 Taormina ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/splendid-hotel-taormina-taormina
- **sito:** http://splendidhoteltaormina.com/
- **Google Maps:** https://maps.google.com/?cid=8802475652031249135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/splendid-hotel-taormina-taormina.it.html

### 30. Taormina B&B
- **id:** `1e5b6ad9-fa17-46f9-870c-102c8bbfa740`
- **source:** onboarding
- **slug:** `taormina-b-b-taormina`
- **città:** Taormina
- **indirizzo:** Salita Lucio Denti, 1A, 98039 Taormina ME, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/taormina-b-b-taormina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15630181119294849546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/taormina-b-b-taormina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

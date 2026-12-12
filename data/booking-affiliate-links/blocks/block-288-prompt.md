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

## Batch 288 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Magico Appartamenti Scafa
- **id:** `101e02ca-83d8-4050-838b-7db94bc56092`
- **source:** onboarding
- **slug:** `magico-appartamenti-scafa-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Magico Appartamenti Scafa Ss113 Km 101 accanto casello ANAS, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/magico-appartamenti-scafa-capo-d-orlando
- **sito:** https://www.casevacanzacapodorlando.it/
- **Google Maps:** https://maps.google.com/?cid=11554243025024131636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/magico-appartamenti-scafa-capo-d-orlando.it.html

### 2. My Dream - Bed And Breakfast e Affitta Camere - Capo d'Orlando
- **id:** `7d9553d8-a77b-4abd-a109-fc8334400d21`
- **source:** onboarding
- **slug:** `my-dream-bed-and-breakfast-e-affitta-camere-capo-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via del Porto, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-dream-bed-and-breakfast-e-affitta-camere-capo-capo-d-orlando
- **sito:** https://www.mydreamcapodorlando.it/
- **Google Maps:** https://maps.google.com/?cid=14762054567301840651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-dream-bed-and-breakfast-e-affitta-camere-capo-capo-d-orlando.it.html

### 3. Qurchiti - Boutique Rooms
- **id:** `38724036-3534-4712-b4f4-33717400f083`
- **source:** onboarding
- **slug:** `qurchiti-boutique-rooms-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Messina, 36, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/qurchiti-boutique-rooms-capo-d-orlando
- **sito:** http://www.qurchiti.com/
- **Google Maps:** https://maps.google.com/?cid=6182175336945879967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/qurchiti-boutique-rooms-capo-d-orlando.it.html

### 4. Seaside Beach Hotel
- **id:** `a8a8b45a-f4f9-4012-8bfc-504a96c06469`
- **source:** onboarding
- **slug:** `seaside-beach-hotel-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Andrea Doria, 63, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seaside-beach-hotel-capo-d-orlando
- **sito:** https://seasidehotel.it/
- **Google Maps:** https://maps.google.com/?cid=11565669644144691171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seaside-beach-hotel-capo-d-orlando.it.html

### 5. Testa di Monaco Natural Beach
- **id:** `7f0a9ff2-c3b0-49d8-8ac6-6a38f5254858`
- **source:** onboarding
- **slug:** `testa-di-monaco-natural-beach-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Nazionale km 100+400, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/testa-di-monaco-natural-beach-capo-d-orlando
- **sito:** http://www.testadimonaconaturalbeach.it/
- **Google Maps:** https://maps.google.com/?cid=6547751052761763963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/testa-di-monaco-natural-beach-capo-d-orlando.it.html

### 6. Villa Mancuso De Gaetani & SPA
- **id:** `f02ebfad-0985-4285-a056-ce5e89fccf7b`
- **source:** onboarding
- **slug:** `villa-mancuso-de-gaetani-spa-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Via Trazzera Marina, 685, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-mancuso-de-gaetani-spa-capo-d-orlando
- **sito:** http://www.villamancusodegaetani.it/
- **Google Maps:** https://maps.google.com/?cid=17570615406091561522&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-mancuso-de-gaetani-spa-capo-d-orlando.it.html

### 7. Vuelle Residence
- **id:** `665eb482-c2a1-43b6-a885-31e26710e0e5`
- **source:** onboarding
- **slug:** `vuelle-residence-capo-d-orlando`
- **città:** Capo d'Orlando
- **indirizzo:** Largo Vittorio Pisani, 10, 98071 Capo d'Orlando ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vuelle-residence-capo-d-orlando
- **sito:** http://www.vuelleresidence.com/
- **Google Maps:** https://maps.google.com/?cid=13456043564929606992&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vuelle-residence-capo-d-orlando.it.html

### 8. B&B La Rosa Celtica
- **id:** `0e705deb-282e-4f99-a9aa-8bddee3c6121`
- **source:** onboarding
- **slug:** `b-b-la-rosa-celtica-capo-di-ponte`
- **città:** Capo di Ponte
- **indirizzo:** Via Colombera, 16, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rosa-celtica-capo-di-ponte
- **sito:** https://www.facebook.com/profile.php?id=100091295940955&mibextid=ZbWKwL
- **Google Maps:** https://maps.google.com/?cid=134053832696036547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rosa-celtica-capo-di-ponte.it.html

### 9. Casa vacanze Ca del Tita
- **id:** `a50a9e7b-f10b-4e22-8477-853c748abbca`
- **source:** onboarding
- **slug:** `casa-vacanze-ca-del-tita-capo-di-ponte`
- **città:** Capo di Ponte
- **indirizzo:** Via Annunciata Cocchetti, 12, 25044 Capo di Ponte BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-ca-del-tita-capo-di-ponte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17838563890770968006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-ca-del-tita-capo-di-ponte.it.html

### 10. I Due Loft
- **id:** `9bed07ef-901b-4079-8e38-4fc24b397ec1`
- **source:** onboarding
- **slug:** `i-due-loft-capo-di-ponte`
- **città:** Capo di Ponte
- **indirizzo:** Via Piana, 20b, 25040 Nadro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-due-loft-capo-di-ponte
- **sito:** https://vacationrentalinspection.com/i-due-loft-italy
- **Google Maps:** https://maps.google.com/?cid=1813600274671601042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-due-loft-capo-di-ponte.it.html

### 11. La Ca dei Fu
- **id:** `cc787ecd-2343-4e63-87ff-d70b37048721`
- **source:** onboarding
- **slug:** `la-ca-dei-fu-capo-di-ponte`
- **città:** Capo di Ponte
- **indirizzo:** Via Imavilla, 25044 Pescarzo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-dei-fu-capo-di-ponte
- **sito:** https://www.facebook.com/profile.php?id=61572298096089
- **Google Maps:** https://maps.google.com/?cid=6546379241688618486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-dei-fu-capo-di-ponte.it.html

### 12. Agriturismo Bisenzio - Braceria-Pizzeria-Camere
- **id:** `9d015923-1ec5-41e6-b212-88bbe7ba2311`
- **source:** onboarding
- **slug:** `agriturismo-bisenzio-braceria-pizzeria-camere-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Strada Provinciale Verentana, 60, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bisenzio-braceria-pizzeria-camere-capodimonte
- **sito:** http://www.agriturismobisenzio.it/
- **Google Maps:** https://maps.google.com/?cid=2370381600659631768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bisenzio-braceria-pizzeria-camere-capodimonte.it.html

### 13. Alloggio turistico 103
- **id:** `fb3dc215-011e-4f7d-92c3-86a0b40f8e5c`
- **source:** onboarding
- **slug:** `alloggio-turistico-103-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Via Guglielmo Marconi, 77, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-turistico-103-capodimonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12117757225960060547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-turistico-103-capodimonte.it.html

### 14. B&B Monte Tavolino
- **id:** `880f02d7-4f04-4be2-9fdd-3fd900de2ac9`
- **source:** onboarding
- **slug:** `b-b-monte-tavolino-capodimonte`
- **città:** Capodimonte
- **indirizzo:** località monte tavolino, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monte-tavolino-capodimonte
- **sito:** https://www.booking.com/hotel/it/b-amp-b-monte-tavolino.html?aid=2434670
- **Google Maps:** https://maps.google.com/?cid=7311520878720486501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monte-tavolino-capodimonte.it.html

### 15. Casa Bompard Studio Apartment
- **id:** `db9c82db-f628-4fec-b086-a7998c489c94`
- **source:** onboarding
- **slug:** `casa-bompard-studio-apartment-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Via dell'Orologio, 34, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bompard-studio-apartment-capodimonte
- **sito:** http://www.casabompard.com/appartamento-lorologio/
- **Google Maps:** https://maps.google.com/?cid=7079474290099705204&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bompard-studio-apartment-capodimonte.it.html

### 16. Il Re Dolce Dormire
- **id:** `7c008be7-8fa6-4818-aeaf-945a89fb55c4`
- **source:** onboarding
- **slug:** `il-re-dolce-dormire-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Via Guglielmo Marconi, 77, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-re-dolce-dormire-capodimonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10578206877128661464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-re-dolce-dormire-capodimonte.it.html

### 17. La casa di Bedelia
- **id:** `5f33492e-1157-44ed-ae47-869fc7e5a7f7`
- **source:** onboarding
- **slug:** `la-casa-di-bedelia-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Via dei Pini, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-bedelia-capodimonte
- **sito:** https://www.booking.com/Pulse-YJPbdS
- **Google Maps:** https://maps.google.com/?cid=1082489800912460323&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-bedelia-capodimonte.it.html

### 18. LAKO Hostel
- **id:** `98ff1cae-f30b-4b04-a2e5-37941e89dcaa`
- **source:** onboarding
- **slug:** `lako-hostel-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Viale Regina Margherita, 48, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lako-hostel-capodimonte
- **sito:** https://www.lakohostel.com/
- **Google Maps:** https://maps.google.com/?cid=14152605020405522569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lako-hostel-capodimonte.it.html

### 19. Poggiolindo B&B
- **id:** `1118dd88-3b29-473c-9bcc-f0d311f106ca`
- **source:** onboarding
- **slug:** `poggiolindo-b-b-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Strada Vicinale, snc, 01010, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggiolindo-b-b-capodimonte
- **sito:** https://www.poggiolindo.it/
- **Google Maps:** https://maps.google.com/?cid=10642843101972861657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggiolindo-b-b-capodimonte.it.html

### 20. Ristorante Hotel Riva blu
- **id:** `cea65d41-5c37-46fb-bcf8-07f7e7be28e5`
- **source:** onboarding
- **slug:** `ristorante-hotel-riva-blu-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Viale Regina Margherita, 7, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-riva-blu-capodimonte
- **sito:** https://www.albergoristoranterivablu.it/
- **Google Maps:** https://maps.google.com/?cid=3168781678144486267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-riva-blu-capodimonte.it.html

### 21. The Lake
- **id:** `c5cb37e4-2e08-414d-84a7-008903bd434b`
- **source:** onboarding
- **slug:** `the-lake-capodimonte`
- **città:** Capodimonte
- **indirizzo:** Viale Regina Margherita, snc, 01010 Capodimonte VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-lake-capodimonte
- **sito:** http://bbthelake.it/
- **Google Maps:** https://maps.google.com/?cid=2731581969995154950&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-lake-capodimonte.it.html

### 22. Carmen's Home Caserta Sud
- **id:** `e97521a1-b0b2-415b-a7bc-7cbf080fd93a`
- **source:** onboarding
- **slug:** `carmen-s-home-caserta-sud-capodrise`
- **città:** Capodrise
- **indirizzo:** Piazza Matilde Serao, 9/Scala B1B, interno 3, 81020 San Nicola la Strada CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carmen-s-home-caserta-sud-capodrise
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18213755061587774947&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carmen-s-home-caserta-sud-capodrise.it.html

### 23. Farina Rooms & Apartments
- **id:** `31f35db2-d7e8-4cc3-ad49-3d7755d295f9`
- **source:** onboarding
- **slug:** `farina-rooms-apartments-capodrise`
- **città:** Capodrise
- **indirizzo:** Via Gentile Domenico, 132, 81020 San Nicola la Strada CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/farina-rooms-apartments-capodrise
- **sito:** http://www.farinarooms.it/
- **Google Maps:** https://maps.google.com/?cid=6178823995734500759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/farina-rooms-apartments-capodrise.it.html

### 24. Hotel Novotel Caserta Sud
- **id:** `42524e6b-34aa-4dea-adca-eb5527a43dc5`
- **source:** onboarding
- **slug:** `hotel-novotel-caserta-sud-capodrise`
- **città:** Capodrise
- **indirizzo:** Ss 87 Sannitica, Km 22 600, 81020 Capodrise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-novotel-caserta-sud-capodrise
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=8954&merchantid=seo-maps-IT-8954&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=18108905896284171303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-novotel-caserta-sud-capodrise.it.html

### 25. Valentino Bed and Breakfast
- **id:** `d02bfa3b-94f2-4e4a-8030-019ade862a32`
- **source:** onboarding
- **slug:** `valentino-bed-and-breakfast-capodrise`
- **città:** Capodrise
- **indirizzo:** Via Retella, 81020 Capodrise CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valentino-bed-and-breakfast-capodrise
- **sito:** https://www.booking.com/Share-xHSIBl
- **Google Maps:** https://maps.google.com/?cid=17844024334903843032&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valentino-bed-and-breakfast-capodrise.it.html

### 26. Casa Campanella Resort
- **id:** `005d1777-ef51-4c49-9aa8-327ae976f54a`
- **source:** onboarding
- **slug:** `casa-campanella-resort-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Localita' Madonnina, 1, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-campanella-resort-capoliveri
- **sito:** http://www.casacampanella.it/
- **Google Maps:** https://maps.google.com/?cid=12485529603328157772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-campanella-resort-capoliveri.it.html

### 27. Country Hotel Residence Pilade
- **id:** `f9915af3-e781-4463-b54a-df0aec3aca3c`
- **source:** onboarding
- **slug:** `country-hotel-residence-pilade-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Località Mola, 5, 57031 Mola LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-hotel-residence-pilade-capoliveri
- **sito:** https://www.hotelpilade.it/
- **Google Maps:** https://maps.google.com/?cid=12289408355964201365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-hotel-residence-pilade-capoliveri.it.html

### 28. Elba Travels
- **id:** `d26bdae7-73a1-4640-9312-853e80c8e004`
- **source:** onboarding
- **slug:** `elba-travels-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Localita' Morcone, 23, 57031 Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elba-travels-capoliveri
- **sito:** https://www.elba-travels.com/
- **Google Maps:** https://maps.google.com/?cid=133952065988476578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elba-travels-capoliveri.it.html

### 29. Hotel Anfora
- **id:** `5d2f7b41-510f-44bb-8b22-6538e454ec0b`
- **source:** onboarding
- **slug:** `hotel-anfora-capoliveri`
- **città:** Capoliveri
- **indirizzo:** Località Naregno, 57031 Naregno LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-anfora-capoliveri
- **sito:** http://www.hotelanfora.it/
- **Google Maps:** https://maps.google.com/?cid=16899563727195248363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-anfora-capoliveri.it.html

### 30. Hotel Antares
- **id:** `9e369210-e4cd-41d3-8cea-4c878d9b3ddb`
- **source:** onboarding
- **slug:** `hotel-antares-capoliveri`
- **città:** Capoliveri
- **indirizzo:** 57031 Lido di Capoliveri LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antares-capoliveri
- **sito:** http://www.elbahotelantares.it/
- **Google Maps:** https://maps.google.com/?cid=8359132548925626048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antares-capoliveri.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

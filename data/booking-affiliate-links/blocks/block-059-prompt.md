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

## Batch 059 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Casa Nadia
- **id:** `5885547b-d2d7-4abe-85b7-ac2e103d71ed`
- **source:** onboarding
- **slug:** `b-b-casa-nadia-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Poggio Scafa, 8, 19031 Fiumaretta di Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-nadia-ameglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14927534859205962594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-nadia-ameglia.it.html

### 2. B&B La Rosa Dei Venti
- **id:** `8917e565-88b9-4e2a-9984-db924483c06b`
- **source:** onboarding
- **slug:** `b-b-la-rosa-dei-venti-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Costro, 20, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-rosa-dei-venti-ameglia
- **sito:** https://sunseekertripper.eu/la-rosa-italy
- **Google Maps:** https://maps.google.com/?cid=8992646922647045939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-rosa-dei-venti-ameglia.it.html

### 3. B&B Villa Ai due Pini
- **id:** `a04a8ed1-5a11-458b-9cc4-7b033a563254`
- **source:** onboarding
- **slug:** `b-b-villa-ai-due-pini-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Pisanello, 159, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-ai-due-pini-ameglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13594107399887522417&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-ai-due-pini-ameglia.it.html

### 4. Case d'Amegia
- **id:** `fea195da-c340-40bf-a2ad-61e6b17af9a4`
- **source:** onboarding
- **slug:** `case-d-amegia-ameglia`
- **città:** Ameglia
- **indirizzo:** Piazza della Libertà, 37, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/case-d-amegia-ameglia
- **sito:** https://case.damegia.it/
- **Google Maps:** https://maps.google.com/?cid=5579253793995196306&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/case-d-amegia-ameglia.it.html

### 5. Hotel Sette Archi
- **id:** `81855e5a-aa98-450a-8baf-e6e3977d0ba7`
- **source:** onboarding
- **slug:** `hotel-sette-archi-ameglia`
- **città:** Ameglia
- **indirizzo:** Via C. A. Fabbricotti, 242, 19031 Bocca di Magra SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sette-archi-ameglia
- **sito:** http://www.hotelsettearchi.com/
- **Google Maps:** https://maps.google.com/?cid=9788256052456627536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sette-archi-ameglia.it.html

### 6. Il Casale del Magra
- **id:** `a303897b-c952-4aa0-a89c-e9d6dc5b309f`
- **source:** onboarding
- **slug:** `il-casale-del-magra-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Don Minzoni, 12, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casale-del-magra-ameglia
- **sito:** http://ameglia.com.es/
- **Google Maps:** https://maps.google.com/?cid=2710183331190113466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casale-del-magra-ameglia.it.html

### 7. Le Camere di Giò
- **id:** `0f3634a2-a738-4cd6-a4f7-ce4826afdbd8`
- **source:** onboarding
- **slug:** `le-camere-di-gio-ameglia`
- **città:** Ameglia
- **indirizzo:** Via XXV Aprile, 30A, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-gio-ameglia
- **sito:** http://www.lecameredigio.it/
- **Google Maps:** https://maps.google.com/?cid=8962784228326866297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-gio-ameglia.it.html

### 8. Le Pinette B&B
- **id:** `9235993e-8a91-452c-9c95-2bdddc85e7db`
- **source:** onboarding
- **slug:** `le-pinette-b-b-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Pisanello, 205, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-pinette-b-b-ameglia
- **sito:** https://timothyrecommends.com/le-pinette-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=16190966396504523934&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-pinette-b-b-ameglia.it.html

### 9. Mobile Homes Ameglia Cinque Terre
- **id:** `3418f5a6-6415-4369-8f5d-ae4426f2c7b7`
- **source:** onboarding
- **slug:** `mobile-homes-ameglia-cinque-terre-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Crociata, 33, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mobile-homes-ameglia-cinque-terre-ameglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15566072611231189341&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mobile-homes-ameglia-cinque-terre-ameglia.it.html

### 10. Plumbago Blue
- **id:** `ab77f698-ea00-4e70-9ed8-a823ea240a06`
- **source:** onboarding
- **slug:** `plumbago-blue-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Pisanello, 134, 19031 Ameglia SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/plumbago-blue-ameglia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13468404152404715173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/plumbago-blue-ameglia.it.html

### 11. Résidence Italia - Luni Mare
- **id:** `d71eee84-2b7b-459e-8979-da47729bd0fa`
- **source:** onboarding
- **slug:** `residence-italia-luni-mare-ameglia`
- **città:** Ameglia
- **indirizzo:** Via Antonio Gramsci, 3, 19034 Luni Mare SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-italia-luni-mare-ameglia
- **sito:** https://www.pierreetvacances.com/fr-fr/fp_IIN_location-residence-italia-luni-mare
- **Google Maps:** https://maps.google.com/?cid=13698915750070434365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-italia-luni-mare-ameglia.it.html

### 12. "La Villa"
- **id:** `078e57a4-cfcd-4daf-8c78-abdab367f9d6`
- **source:** onboarding
- **slug:** `la-villa-amelia`
- **città:** Amelia
- **indirizzo:** Via Roma - Strada Statale 205, 36, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villa-amelia
- **sito:** https://www.bed-and-breakfast.it/
- **Google Maps:** https://maps.google.com/?cid=2509551915494997253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villa-amelia.it.html

### 13. Agriturismo Canonici
- **id:** `ba26c4ef-242a-4dff-b93f-02d6a073b920`
- **source:** onboarding
- **slug:** `agriturismo-canonici-amelia`
- **città:** Amelia
- **indirizzo:** Strada di canonici, Sambuceto, di, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-canonici-amelia
- **sito:** https://agriturismo-canonici.com.es/
- **Google Maps:** https://maps.google.com/?cid=4583047891366783191&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-canonici-amelia.it.html

### 14. Agriturismo Marinella
- **id:** `8ab8d1c5-9558-4536-8aed-33e0b5f9eb25`
- **source:** onboarding
- **slug:** `agriturismo-marinella-amelia`
- **città:** Amelia
- **indirizzo:** Strada di Scendone, 6, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-marinella-amelia
- **sito:** http://www.agriturismomarinella.it/
- **Google Maps:** https://maps.google.com/?cid=2023306139372142630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-marinella-amelia.it.html

### 15. B&B44
- **id:** `717c7c20-c105-44a8-bff4-c528ff1fde44`
- **source:** onboarding
- **slug:** `b-b44-amelia`
- **città:** Amelia
- **indirizzo:** Piazza Augusto Vera, 2, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b44-amelia
- **sito:** https://bnb44.com.es/
- **Google Maps:** https://maps.google.com/?cid=4084167017435104305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b44-amelia.it.html

### 16. Casale Viridi
- **id:** `8002d0e3-fa4c-47b6-87f6-3027ed8f92d3`
- **source:** onboarding
- **slug:** `casale-viridi-amelia`
- **città:** Amelia
- **indirizzo:** Via Tiberina, 05035 Narni Scalo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-viridi-amelia
- **sito:** https://www.casaleviridi.it/
- **Google Maps:** https://maps.google.com/?cid=9828497202548018443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-viridi-amelia.it.html

### 17. Hotel Narnia
- **id:** `18201d55-d040-4bca-9654-5edbeace172e`
- **source:** onboarding
- **slug:** `hotel-narnia-amelia`
- **città:** Amelia
- **indirizzo:** Viale della Stazione, 12, 05035 Narni Scalo TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-narnia-amelia
- **sito:** https://www.hotel-narnia.com/
- **Google Maps:** https://maps.google.com/?cid=2661919883203196678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-narnia-amelia.it.html

### 18. L' Albero degli Struzzi
- **id:** `5c0e60f2-0129-4098-96c8-6ad76df8ad75`
- **source:** onboarding
- **slug:** `l-albero-degli-struzzi-amelia`
- **città:** Amelia
- **indirizzo:** Via Ortana, 58, 05028 Penna in Teverina TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-albero-degli-struzzi-amelia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1927836563244171094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-albero-degli-struzzi-amelia.it.html

### 19. La Casetta di Lilly
- **id:** `53109c9e-e284-4ee2-b20c-12924863d120`
- **source:** onboarding
- **slug:** `la-casetta-di-lilly-amelia`
- **città:** Amelia
- **indirizzo:** Str, Strada di San Cristoforo, 3A, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-di-lilly-amelia
- **sito:** http://la-casetta-di-lilly.com.es/2024
- **Google Maps:** https://maps.google.com/?cid=5714362978984541521&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-di-lilly-amelia.it.html

### 20. La Corte Di Alice
- **id:** `7c78b035-afed-4133-ad14-5103fc1e851f`
- **source:** onboarding
- **slug:** `la-corte-di-alice-amelia`
- **città:** Amelia
- **indirizzo:** Vicolo dell'Aquila, 4, 05020 Lugnano In Teverina TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-di-alice-amelia
- **sito:** http://la-corte-di-alice.com.es/
- **Google Maps:** https://maps.google.com/?cid=7017725919959015119&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-di-alice-amelia.it.html

### 21. Locanda Fosca Umbra
- **id:** `cbf6fba2-18f3-496f-9590-e467c40e6250`
- **source:** onboarding
- **slug:** `locanda-fosca-umbra-amelia`
- **città:** Amelia
- **indirizzo:** Via Tiberina, 164, 05035 Taizzano TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-fosca-umbra-amelia
- **sito:** http://www.foscaumbra.it/
- **Google Maps:** https://maps.google.com/?cid=961301700953408110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-fosca-umbra-amelia.it.html

### 22. Marco & Andrea - Agriturismo Collepina
- **id:** `6134d43d-7c1f-4c7e-a7b9-7ef2a2250cc4`
- **source:** onboarding
- **slug:** `marco-andrea-agriturismo-collepina-amelia`
- **città:** Amelia
- **indirizzo:** Località Collepina, 05022 Amelia TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marco-andrea-agriturismo-collepina-amelia
- **sito:** http://www.agriturismomarcoeandrea.com/
- **Google Maps:** https://maps.google.com/?cid=16286118540478394105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marco-andrea-agriturismo-collepina-amelia.it.html

### 23. Villa Magnolia
- **id:** `215efa86-85dd-456f-bf45-01ad2797b428`
- **source:** onboarding
- **slug:** `villa-magnolia-amelia`
- **città:** Amelia
- **indirizzo:** Via S. Giuseppe, 22, 01030 Bassano in Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-magnolia-amelia
- **sito:** https://www.villamagnoliabassano.it/
- **Google Maps:** https://maps.google.com/?cid=14416749738231715670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-magnolia-amelia.it.html

### 24. Agriturismo Masseria Farina
- **id:** `7afb7a3a-5cd5-4d4f-a067-ecdf36ceab52`
- **source:** onboarding
- **slug:** `agriturismo-masseria-farina-amendolara`
- **città:** Amendolara
- **indirizzo:** c.da Falabella, 87070 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-farina-amendolara
- **sito:** http://www.agriturismomasseriafarina.it/
- **Google Maps:** https://maps.google.com/?cid=8087242205055596753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-farina-amendolara.it.html

### 25. Alba de Mar B&B
- **id:** `9973dbb1-19da-41b9-8287-9642a79186ee`
- **source:** onboarding
- **slug:** `alba-de-mar-b-b-amendolara`
- **città:** Amendolara
- **indirizzo:** Contrada Civita, 87070 Villaggio Baia del Castello CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-de-mar-b-b-amendolara
- **sito:** https://rafaelstravelexperience.com/alba-de-mar-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=11674329266035294875&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-de-mar-b-b-amendolara.it.html

### 26. B&B Apollonia Roseto Capo Spulico
- **id:** `0ff38421-aa4c-498a-b723-a6b5515d5313`
- **source:** onboarding
- **slug:** `b-b-apollonia-roseto-capo-spulico-amendolara`
- **città:** Amendolara
- **indirizzo:** Via Piano Marina, 49, 87070 Borgata Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-apollonia-roseto-capo-spulico-amendolara
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16889359138641660110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-apollonia-roseto-capo-spulico-amendolara.it.html

### 27. B&B Rosa Dei Venti
- **id:** `4c44710b-e516-4508-bca8-c470fe5a3f85`
- **source:** onboarding
- **slug:** `b-b-rosa-dei-venti-amendolara`
- **città:** Amendolara
- **indirizzo:** Contrada Civita, 87070 Villaggio Baia del Castello CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosa-dei-venti-amendolara
- **sito:** https://www.hotelscheck-in.com/bebrosadeiventi/it/
- **Google Maps:** https://maps.google.com/?cid=13167295880931484115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosa-dei-venti-amendolara.it.html

### 28. I Coralli b&b
- **id:** `66387bc6-a5e9-403b-bd3d-c60a77216d83`
- **source:** onboarding
- **slug:** `i-coralli-b-b-amendolara`
- **città:** Amendolara
- **indirizzo:** 5 Via Ferruccio Parri, 87071 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-coralli-b-b-amendolara
- **sito:** https://surilovestotravel.com/orchidea-b-amp-b-italy
- **Google Maps:** https://maps.google.com/?cid=971788384374048825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-coralli-b-b-amendolara.it.html

### 29. La dimora di Angela
- **id:** `be0ee4ce-9e59-4197-8759-a11ff2fc5198`
- **source:** onboarding
- **slug:** `la-dimora-di-angela-amendolara`
- **città:** Amendolara
- **indirizzo:** Contrada Gabriele, 9, 87071 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-angela-amendolara
- **sito:** https://www.booking.com/hotel/it/la-dimora-di-angela-amendolara.it.html
- **Google Maps:** https://maps.google.com/?cid=11801585729554939536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-angela-amendolara.it.html

### 30. La dimora di Poseidone
- **id:** `8887cfa1-335a-4737-b1c9-23e946a94202`
- **source:** onboarding
- **slug:** `la-dimora-di-poseidone-amendolara`
- **città:** Amendolara
- **indirizzo:** Contrada colfari, 1, 87071 Amendolara CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-poseidone-amendolara
- **sito:** http://poseidonecalabria.it/
- **Google Maps:** https://maps.google.com/?cid=16807618993728268169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-poseidone-amendolara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

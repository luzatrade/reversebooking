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

## Batch 136 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Puro
- **id:** `399b7637-cc32-4cbf-b27b-7a34d5a9b014`
- **source:** onboarding
- **slug:** `agriturismo-puro-barga`
- **città:** Barga
- **indirizzo:** Località Pozza, 1, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-puro-barga
- **sito:** https://www.airbnb.it/rooms/40714789?guests=1&adults=1&s=67&unique_share_id=6e820735-dcc4-4113-92a0-d5f765d2af85
- **Google Maps:** https://maps.google.com/?cid=11051710907215824153&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-puro-barga.it.html

### 2. Albergo Alpino
- **id:** `32061a7e-7ad6-40a2-8b81-65063fa310d3`
- **source:** onboarding
- **slug:** `albergo-alpino-barga`
- **città:** Barga
- **indirizzo:** Viale Giovanni Pascoli, 41, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alpino-barga
- **sito:** http://www.bargaholiday.com/
- **Google Maps:** https://maps.google.com/?cid=9090853912651100970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alpino-barga.it.html

### 3. Albergo Gorizia - Fornaci di Barga
- **id:** `561c33fa-92f5-4086-8531-49079aa8225d`
- **source:** onboarding
- **slug:** `albergo-gorizia-fornaci-di-barga-barga`
- **città:** Barga
- **indirizzo:** Viale Cesare Battisti, 16, 55051 Fornaci di Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-gorizia-fornaci-di-barga-barga
- **sito:** https://www.garfagnanahotel.com/default.asp?nome=Fornaci%20di%20Barga%20-%20Hotel%20Gorizia&pag=38
- **Google Maps:** https://maps.google.com/?cid=18308618496041480337&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-gorizia-fornaci-di-barga-barga.it.html

### 4. Friendly Hotel Affittacamere - Barga
- **id:** `119f5b9b-a155-440d-beb8-9ca640a6ad6b`
- **source:** onboarding
- **slug:** `friendly-hotel-affittacamere-barga-barga`
- **città:** Barga
- **indirizzo:** Via di Mezzo, 17, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/friendly-hotel-affittacamere-barga-barga
- **sito:** https://www.casacordatifriendlyhotel.com/
- **Google Maps:** https://maps.google.com/?cid=10413842421480757251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/friendly-hotel-affittacamere-barga-barga.it.html

### 5. Hotel La Pergola Barga Chat sul Sito (CircuitoLuccaTurismo)
- **id:** `86104995-1caf-4f9d-bc57-0957cb876190`
- **source:** onboarding
- **slug:** `hotel-la-pergola-barga-chat-sul-sito-circuitoluc-barga`
- **città:** Barga
- **indirizzo:** Via Sant'Antonio, 1, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pergola-barga-chat-sul-sito-circuitoluc-barga
- **sito:** https://www.hotel-lapergola.eu/
- **Google Maps:** https://maps.google.com/?cid=1730402405697766806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pergola-barga-chat-sul-sito-circuitoluc-barga.it.html

### 6. La Fatina Lodge
- **id:** `2ec719b4-569e-42e3-abb2-31fb16b6dbdd`
- **source:** onboarding
- **slug:** `la-fatina-lodge-barga`
- **città:** Barga
- **indirizzo:** Località Gragnana, 6, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fatina-lodge-barga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16795220576056471172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fatina-lodge-barga.it.html

### 7. La Limonaia di Casagrande
- **id:** `cdb87a04-50ce-4488-abe7-c605c3ce9243`
- **source:** onboarding
- **slug:** `la-limonaia-di-casagrande-barga`
- **città:** Barga
- **indirizzo:** Località S. Maria, 14, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-limonaia-di-casagrande-barga
- **sito:** https://www.facebook.com/lalimonaiadicasagrande/
- **Google Maps:** https://maps.google.com/?cid=12216584235610304415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-limonaia-di-casagrande-barga.it.html

### 8. La Terrazza
- **id:** `47065e06-1b1f-442c-b187-a0b062101445`
- **source:** onboarding
- **slug:** `la-terrazza-barga`
- **città:** Barga
- **indirizzo:** Piazza Beato Michele, 24, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-barga
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17476874246316572469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-barga.it.html

### 9. Le sette fontane
- **id:** `3e2b7d80-8ebb-4570-b88c-44a61b8059f9`
- **source:** onboarding
- **slug:** `le-sette-fontane-barga`
- **città:** Barga
- **indirizzo:** Via Marzabotto, 2, 55051 Mologno LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-sette-fontane-barga
- **sito:** https://divingdwelling.eu/le-sette-fontane-italy
- **Google Maps:** https://maps.google.com/?cid=2731331493364702188&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-sette-fontane-barga.it.html

### 10. Loft Moorings
- **id:** `8c1f1c4e-33a4-4413-9b18-22ae9d68e2b8`
- **source:** onboarding
- **slug:** `loft-moorings-barga`
- **città:** Barga
- **indirizzo:** Via Guglielmo Marconi, 43, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/loft-moorings-barga
- **sito:** https://www.booking.com/hotel/it/loft-moorings.it.html?aid=304142&label=gen173nr-1DCAEoggI46AdIFFgEaHGIAQGYARS4ARjIAQzYAQPoAQH4AQKIAgGoAgS4AtDj0pcGwAIB0gIkMmMxMzc5MzEtMzBjMy00MGJlLTkwODktYzQyNjM2NTg2MWU32AIE4AIB&sid=2186a69a9721aee6bf133aef9885e529&all_sr_blocks=891235701_359260717_2_0_0&checkin=2022-08-23&checkout=2022-08-26&dest_id=-111248&dest_type=city&dist=0&group_adults=2&group_children=0&hapos=6&highlighted_blocks=891235701_359260717_2_0_0&hpos=6&matching_block_id=891235701_359260717_2_0_0&no_rooms=1&req_adults=2&req_children=0&room1=A,A&sb_price_type=total&sr_order=popularity&sr_pri_blocks=891235701_359260717_2_0_0__31178&srepoch=1660203510&srpvid=109735baafb502ac&type=total&ucfs=1&activeTab=main
- **Google Maps:** https://maps.google.com/?cid=7770165677923635803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/loft-moorings-barga.it.html

### 11. Nel Cielo di Barga Bed & Breakfast
- **id:** `59b6d8b1-c83e-4e7a-9209-a20cde53bd5f`
- **source:** onboarding
- **slug:** `nel-cielo-di-barga-bed-breakfast-barga`
- **città:** Barga
- **indirizzo:** Vicolo Nardi, 5, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nel-cielo-di-barga-bed-breakfast-barga
- **sito:** http://nelcielodibarga.com/contact-location/
- **Google Maps:** https://maps.google.com/?cid=2314126590172148644&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nel-cielo-di-barga-bed-breakfast-barga.it.html

### 12. The Liberties Tuscany
- **id:** `00ce79be-404a-4ed0-9b3c-38613dd86ae5`
- **source:** onboarding
- **slug:** `the-liberties-tuscany-barga`
- **città:** Barga
- **indirizzo:** Via Guglielmo Marconi, 33, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-liberties-tuscany-barga
- **sito:** https://thelibertiestuscany.ie/
- **Google Maps:** https://maps.google.com/?cid=8367422855259892866&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-liberties-tuscany-barga.it.html

### 13. Villa Gherardi Hostel
- **id:** `f969d9c9-1d0d-4365-8028-54f7aa2553dc`
- **source:** onboarding
- **slug:** `villa-gherardi-hostel-barga`
- **città:** Barga
- **indirizzo:** V. dell'Acquedotto, 18, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gherardi-hostel-barga
- **sito:** http://www.villagherardi.it/
- **Google Maps:** https://maps.google.com/?cid=7971307829372576114&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gherardi-hostel-barga.it.html

### 14. Villa Moorings Hotel
- **id:** `b47a3d4f-5273-4aba-949b-24655fb1c3af`
- **source:** onboarding
- **slug:** `villa-moorings-hotel-barga`
- **città:** Barga
- **indirizzo:** Via Roma, 18, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-moorings-hotel-barga
- **sito:** https://www.villamoorings.it/
- **Google Maps:** https://maps.google.com/?cid=8642184664547885395&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-moorings-hotel-barga.it.html

### 15. Zi' Rosa
- **id:** `99cebe39-c570-4b04-8efb-43af384236c2`
- **source:** onboarding
- **slug:** `zi-rosa-barga`
- **città:** Barga
- **indirizzo:** Via Torino, 7, 55051 Barga LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zi-rosa-barga
- **sito:** https://travelstays.eu/zi-39-rosa-italy
- **Google Maps:** https://maps.google.com/?cid=17966397916991738540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zi-rosa-barga.it.html

### 16. B&B Casa Bea
- **id:** `b995772b-e637-4df0-be46-e3ff68203095`
- **source:** onboarding
- **slug:** `b-b-casa-bea-bargagli`
- **città:** Bargagli
- **indirizzo:** Via Monte Sabotino, 16, 16021 Bargagli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-bea-bargagli
- **sito:** https://liguriadventure.it/bed-and-breakfast-casa-bea-genova/
- **Google Maps:** https://maps.google.com/?cid=10645432117904857015&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-bea-bargagli.it.html

### 17. B&B TRE PINI
- **id:** `af44a03b-b043-4180-b076-f6a84448f7ba`
- **source:** onboarding
- **slug:** `b-b-tre-pini-bargagli`
- **città:** Bargagli
- **indirizzo:** Via E. Giacomazzi, 274, 16021 Bargagli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-tre-pini-bargagli
- **sito:** http://www.bbtrepini.com/
- **Google Maps:** https://maps.google.com/?cid=16040436810254273546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-tre-pini-bargagli.it.html

### 18. Hotel Iris
- **id:** `7e5ad660-53c9-475d-8a39-01750f81f12b`
- **source:** onboarding
- **slug:** `hotel-iris-bargagli`
- **città:** Bargagli
- **indirizzo:** Via Gabriele Rossetti, 3, 16148, 44.38861843216995, 8, 99790051586851 Genova GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-iris-bargagli
- **sito:** https://www.hoteliris.it/
- **Google Maps:** https://maps.google.com/?cid=17615424990458039203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-iris-bargagli.it.html

### 19. Il Maestro di Tourlach - Luxury room in the woods with two pools
- **id:** `9ca4ebd8-ad64-4a26-abf0-83abe5bf970d`
- **source:** onboarding
- **slug:** `il-maestro-di-tourlach-luxury-room-in-the-woods-bargagli`
- **città:** Bargagli
- **indirizzo:** Via Pasubio, 15, 16021 Bargagli GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-maestro-di-tourlach-luxury-room-in-the-woods-bargagli
- **sito:** https://www.ilmaestroditourlach.com/
- **Google Maps:** https://maps.google.com/?cid=12417221364889931299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-maestro-di-tourlach-luxury-room-in-the-woods-bargagli.it.html

### 20. Agribenessere agli abatti
- **id:** `5781f4ae-8348-4bc0-84f4-9b86968447a4`
- **source:** onboarding
- **slug:** `agribenessere-agli-abatti-bobbio-pellice`
- **città:** Barge
- **indirizzo:** Via Pian Lissard, 63, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agribenessere-agli-abatti-bobbio-pellice
- **sito:** https://www.agribenessereagliabatti.org/
- **Google Maps:** https://maps.google.com/?cid=7079585611119927976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agribenessere-agli-abatti-bobbio-pellice.it.html

### 21. Alter Hotel
- **id:** `019cf754-bb26-42e6-b78e-0a6aba1ee638`
- **source:** onboarding
- **slug:** `alter-hotel-barge`
- **città:** Barge
- **indirizzo:** Piazza Stazione, 1, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alter-hotel-barge
- **sito:** http://www.alterhotel.com/
- **Google Maps:** https://maps.google.com/?cid=4075852232695614321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alter-hotel-barge.it.html

### 22. Azienda Agrituristica Cascina Nuova
- **id:** `4287a74a-1f15-4737-9c7e-114fba8606ca`
- **source:** onboarding
- **slug:** `azienda-agrituristica-cascina-nuova-campiglione-fenile`
- **città:** Barge
- **indirizzo:** Via Soleabò, 27, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agrituristica-cascina-nuova-campiglione-fenile
- **sito:** http://www.agriturismocascinanuova.com/
- **Google Maps:** https://maps.google.com/?cid=13954831950578730205&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agrituristica-cascina-nuova-campiglione-fenile.it.html

### 23. B&B Il bosco delle terrecotte
- **id:** `11ee53ea-6a0c-4ccf-9b52-86feec0e19d6`
- **source:** onboarding
- **slug:** `b-b-il-bosco-delle-terrecotte-barge`
- **città:** Barge
- **indirizzo:** Via Vigne di Spagna (numeri pari), 18, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-bosco-delle-terrecotte-barge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7023967207039178451&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-bosco-delle-terrecotte-barge.it.html

### 24. Bargiolina
- **id:** `8f36658d-a616-4b39-95d4-4f8746830e8b`
- **source:** onboarding
- **slug:** `bargiolina-barge`
- **città:** Barge
- **indirizzo:** Via Antica Torriana, 11, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bargiolina-barge
- **sito:** https://www.bargiolina.it/en/
- **Google Maps:** https://maps.google.com/?cid=13582816592933684301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bargiolina-barge.it.html

### 25. Ca' Battisti
- **id:** `308c7e6e-35ed-4071-b83a-112e50227b62`
- **source:** onboarding
- **slug:** `ca-battisti-barge`
- **città:** Barge
- **indirizzo:** Via Carle Costanzo, 94, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-battisti-barge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7734461528366263979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-battisti-barge.it.html

### 26. Il borgo
- **id:** `a15b5a80-bde2-49bc-9835-14b186650c61`
- **source:** onboarding
- **slug:** `il-borgo-barge`
- **città:** Barge
- **indirizzo:** Via Carle Costanzo, 128, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-barge
- **sito:** https://hotellone.eu/il-borgo-barge
- **Google Maps:** https://maps.google.com/?cid=9373251350163329431&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-barge.it.html

### 27. La Ca' 'd Guelfo
- **id:** `83fca560-880e-47dc-b9a5-1afd05775fda`
- **source:** onboarding
- **slug:** `la-ca-d-guelfo-barge`
- **città:** Barge
- **indirizzo:** Via Pian Lissard, 3, 12032 Barge CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-ca-d-guelfo-barge
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7486259450859683961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-ca-d-guelfo-barge.it.html

### 28. Al Poggio Verde
- **id:** `a54f9d04-4765-4c19-b27b-4ae03eac17da`
- **source:** onboarding
- **slug:** `al-poggio-verde-barghe`
- **città:** Barghe
- **indirizzo:** Via Paghera, 9, 25070 Barghe BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-poggio-verde-barghe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1911632451334032936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-poggio-verde-barghe.it.html

### 29. Al Poggio Verde
- **id:** `e7dc6212-0f67-4f7a-9930-2ecabb497093`
- **source:** onboarding
- **slug:** `al-poggio-verde-barghe-2`
- **città:** Barghe
- **indirizzo:** Via del Fango, 29, 25070 Barghe BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-poggio-verde-barghe-2
- **sito:** http://www.alpoggioverde.it/
- **Google Maps:** https://maps.google.com/?cid=17474480137847014925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-poggio-verde-barghe-2.it.html

### 30. Albergo Splendid meublé
- **id:** `c6dea063-3cbe-49bd-a1fb-72097fca6258`
- **source:** onboarding
- **slug:** `albergo-splendid-meuble-barghe`
- **città:** Barghe
- **indirizzo:** Via Pietro da Salò, 73, 25087 Salò BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-splendid-meuble-barghe
- **sito:** http://www.splendidweb.com/
- **Google Maps:** https://maps.google.com/?cid=8338891403229085542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-splendid-meuble-barghe.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

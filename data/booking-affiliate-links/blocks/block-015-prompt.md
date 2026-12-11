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

## Batch 015 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Adria
- **id:** `2a7e4477-6255-47f3-bad2-a6c3181330be`
- **source:** onboarding
- **slug:** `hotel-adria-adria`
- **città:** Adria
- **indirizzo:** Viale 2 Giugno angolo, Via XIII Traversa, 19, 48015 Milano Marittima RA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-adria
- **sito:** https://www.hoteladriaonline.it/
- **Google Maps:** https://maps.google.com/?cid=15733662597952933578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-adria.it.html

### 2. Hotel Adria
- **id:** `ad24dcde-f242-4397-bcae-30413a12cbb1`
- **source:** onboarding
- **slug:** `hotel-adria-adria-4`
- **città:** Adria
- **indirizzo:** Radnička ul. 46, 20000, Dubrovnik, Croazia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-adria-4
- **sito:** http://www.hotel-adria-dubrovnik.com/
- **Google Maps:** https://maps.google.com/?cid=12492420657699540425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-adria-4.it.html

### 3. Hotel Adria beach club
- **id:** `b96ec94a-664c-430c-ad08-0f8bdca91af3`
- **source:** onboarding
- **slug:** `hotel-adria-beach-club-adria`
- **città:** Adria
- **indirizzo:** Viale G. Carducci, 281, 47042 Villamarina FC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-beach-club-adria
- **sito:** http://www.gardellihotels.com/it/adria-beach.php
- **Google Maps:** https://maps.google.com/?cid=8554035998017233643&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-beach-club-adria.it.html

### 4. Hotel Leon Bianco
- **id:** `2c1c1daf-9a2f-4893-8229-3b343e65ba9f`
- **source:** onboarding
- **slug:** `hotel-leon-bianco-adria`
- **città:** Adria
- **indirizzo:** Piazza Camillo Benso di Cavour, 9, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leon-bianco-adria
- **sito:** http://www.hotelleonbianco.eu/
- **Google Maps:** https://maps.google.com/?cid=16767224211900406098&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leon-bianco-adria.it.html

### 5. Hotel Mauro
- **id:** `e3059b4c-c00e-483f-9b0f-d1cfee854154`
- **source:** onboarding
- **slug:** `hotel-mauro-adria`
- **città:** Adria
- **indirizzo:** Via Roma, 30/B, 45019 Taglio di Po RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mauro-adria
- **sito:** http://www.hotelmauro.it/
- **Google Maps:** https://maps.google.com/?cid=6485575818555374536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mauro-adria.it.html

### 6. Hotel Stella D'Italia
- **id:** `47e890d6-5cdb-42a8-accc-f7c5f447cc0f`
- **source:** onboarding
- **slug:** `hotel-stella-d-italia-adria`
- **città:** Adria
- **indirizzo:** Viale Umberto Maddalena, 4, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-d-italia-adria
- **sito:** http://www.hotelstelladitalia-adria.it/
- **Google Maps:** https://maps.google.com/?cid=18086355725622388319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-d-italia-adria.it.html

### 7. Hotel Tessarin
- **id:** `f98c118f-a811-4cdd-81bc-d45f717bb929`
- **source:** onboarding
- **slug:** `hotel-tessarin-adria`
- **città:** Adria
- **indirizzo:** Piazza Venezia, 4, 45019 Taglio di Po RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tessarin-adria
- **sito:** http://www.hotel-tessarin.com/
- **Google Maps:** https://maps.google.com/?cid=13349872161694921871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tessarin-adria.it.html

### 8. La Bicocca B&B
- **id:** `d31b4deb-ea12-4472-b381-bad80fe7149d`
- **source:** onboarding
- **slug:** `la-bicocca-b-b-adria`
- **città:** Adria
- **indirizzo:** Vicolo Amolaretta, 24, 45011 Adria RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-bicocca-b-b-adria
- **sito:** https://la-bicocca-bb.percorsiitaliani.top/
- **Google Maps:** https://maps.google.com/?cid=2727917169759662389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-bicocca-b-b-adria.it.html

### 9. Al Lago
- **id:** `dd57331e-fb37-4ef2-9d73-e17548ad00a0`
- **source:** onboarding
- **slug:** `al-lago-adro`
- **città:** Adro
- **indirizzo:** Via Sole delle Alpi, 24, 25030 Adro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-lago-adro
- **sito:** https://timothylovestotravel.com/al-lago-grumello-del-monte-italy
- **Google Maps:** https://maps.google.com/?cid=5082887503586191418&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-lago-adro.it.html

### 10. B&B A due passi dal Lago
- **id:** `35e2ad5a-64ad-4ab8-aceb-ed6225f9b493`
- **source:** onboarding
- **slug:** `b-b-a-due-passi-dal-lago-adro`
- **città:** Adro
- **indirizzo:** Via F. Pezzotti, 20, 25030 Adro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-due-passi-dal-lago-adro
- **sito:** http://www.booking.com/Share-jvhe33
- **Google Maps:** https://maps.google.com/?cid=11272007791309913611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-due-passi-dal-lago-adro.it.html

### 11. Hotel Empire Resort
- **id:** `e4fdeb82-fa22-4dbd-9c9d-7bd42298cbc0`
- **source:** onboarding
- **slug:** `hotel-empire-resort-adro`
- **città:** Adro
- **indirizzo:** Via del Dossello, n.30, 25049 Clusane BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-empire-resort-adro
- **sito:** http://www.hotelempireresort.it/
- **Google Maps:** https://maps.google.com/?cid=9995730597034863821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-empire-resort-adro.it.html

### 12. Relaisfranciacorta
- **id:** `0db6d9a7-83a8-430f-a839-062d1d750ffa`
- **source:** onboarding
- **slug:** `relaisfranciacorta-adro`
- **città:** Adro
- **indirizzo:** Via A. Manzoni, 29, 25040 Colombaro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relaisfranciacorta-adro
- **sito:** https://www.relaisfranciacorta.it/
- **Google Maps:** https://maps.google.com/?cid=16424676940657553192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relaisfranciacorta-adro.it.html

### 13. Agriturismo "Ai Progni "
- **id:** `1f24008e-1292-47c5-9007-b05fb8be34e9`
- **source:** onboarding
- **slug:** `agriturismo-ai-progni-affi`
- **città:** Affi
- **indirizzo:** Via Progni, 7, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-progni-affi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2523920038960387360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-progni-affi.it.html

### 14. Agriturismo Riondel
- **id:** `5710bb55-076b-4641-9829-650b2b3cb4cb`
- **source:** onboarding
- **slug:** `agriturismo-riondel-affi`
- **città:** Affi
- **indirizzo:** Località Coletto, 1, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riondel-affi
- **sito:** http://www.agriturismoriondel.it/
- **Google Maps:** https://maps.google.com/?cid=4502279179297117066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riondel-affi.it.html

### 15. B&B Da Patty
- **id:** `9ffeb7c3-85d5-4fb5-94bf-5f77aecf8eb8`
- **source:** onboarding
- **slug:** `b-b-da-patty-affi`
- **città:** Affi
- **indirizzo:** Via Don Gnocchi, 3, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-patty-affi
- **sito:** https://bbdapatty.it/
- **Google Maps:** https://maps.google.com/?cid=4428062916207227292&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-patty-affi.it.html

### 16. B&B HOTEL Affi Lago di Garda
- **id:** `d6be2b53-2c69-41d6-a806-95f3fb00a0c8`
- **source:** onboarding
- **slug:** `b-b-hotel-affi-lago-di-garda-affi`
- **città:** Affi
- **indirizzo:** Via Crivellin, 1A, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-affi-lago-di-garda-affi
- **sito:** https://www.hotel-bb.com/it/hotel/affi-lago-di-garda?utm_source=googlemaps&utm_medium=fichehotel&utm_campaign=yext
- **Google Maps:** https://maps.google.com/?cid=2667026113049811928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-affi-lago-di-garda-affi.it.html

### 17. B&B La Corte
- **id:** `11cc92a0-e194-433b-aaad-92d3b0a90397`
- **source:** onboarding
- **slug:** `b-b-la-corte-affi`
- **città:** Affi
- **indirizzo:** Caorsa, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-corte-affi
- **sito:** https://bnblacorte.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=15452805973358840954&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-corte-affi.it.html

### 18. B&B La Magnolia
- **id:** `bd93b25b-7032-4ed8-8b82-6251dd7399de`
- **source:** onboarding
- **slug:** `b-b-la-magnolia-affi`
- **città:** Affi
- **indirizzo:** Via Beccherle Ingegner, 618, 37013 Ceredello VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-magnolia-affi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2229666842441332060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-magnolia-affi.it.html

### 19. Best Western Hotel Garda
- **id:** `ebdea692-b2b2-4e77-8447-16444ca4b508`
- **source:** onboarding
- **slug:** `best-western-hotel-garda-affi`
- **città:** Affi
- **indirizzo:** Via G. Carducci, 2B, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-garda-affi
- **sito:** http://www.hotel-garda.it/
- **Google Maps:** https://maps.google.com/?cid=6697881496098153879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-garda-affi.it.html

### 20. Corte Castello
- **id:** `7512c1e3-30e1-4999-aebb-74b399718428`
- **source:** onboarding
- **slug:** `corte-castello-affi`
- **città:** Affi
- **indirizzo:** Via Incaffi, 11, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-castello-affi
- **sito:** https://www.cortecastelloincaffi.it/
- **Google Maps:** https://maps.google.com/?cid=361474345682998250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-castello-affi.it.html

### 21. Corte Impero Hotel & Restaurant
- **id:** `d0607339-e5ce-41e3-9824-2e9a5eb04d42`
- **source:** onboarding
- **slug:** `corte-impero-hotel-restaurant-affi`
- **città:** Affi
- **indirizzo:** Via Pozzo dell'Amore, 35, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-impero-hotel-restaurant-affi
- **sito:** http://www.hotelcorteimpero.com/
- **Google Maps:** https://maps.google.com/?cid=3328141155324230978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-impero-hotel-restaurant-affi.it.html

### 22. Hotel Fortuna
- **id:** `1701b76d-9986-43ee-8193-2820bba64391`
- **source:** onboarding
- **slug:** `hotel-fortuna-affi`
- **città:** Affi
- **indirizzo:** Via Costabella, 17/19, 37010 Albaré Stazione VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fortuna-affi
- **sito:** https://www.hotelfortunavr.it/
- **Google Maps:** https://maps.google.com/?cid=5800899359881056980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fortuna-affi.it.html

### 23. Il Pigno
- **id:** `e710a080-8591-40f2-a8ea-75d7d63657dd`
- **source:** onboarding
- **slug:** `il-pigno-affi`
- **città:** Affi
- **indirizzo:** Via Pigno, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-pigno-affi
- **sito:** http://www.ilpigno.eu/
- **Google Maps:** https://maps.google.com/?cid=2051641615267959794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-pigno-affi.it.html

### 24. Le Cocche
- **id:** `535c7b2d-a85c-474e-9df1-4780302d3567`
- **source:** onboarding
- **slug:** `le-cocche-affi`
- **città:** Affi
- **indirizzo:** Località Cocche, 2, 37010 Affi VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-cocche-affi
- **sito:** http://le-cocche.nord-italia.it/
- **Google Maps:** https://maps.google.com/?cid=1576080422922209580&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-cocche-affi.it.html

### 25. Nido del Nibbio
- **id:** `84261b17-70ff-4d49-888a-e215cc530f61`
- **source:** onboarding
- **slug:** `nido-del-nibbio-affile`
- **città:** Affile
- **indirizzo:** SP44b, 00028 Livata, Subiaco RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nido-del-nibbio-affile
- **sito:** http://nidodelnibbio.com/
- **Google Maps:** https://maps.google.com/?cid=18201966566423316520&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nido-del-nibbio-affile.it.html

### 26. Storico Hotel Italia
- **id:** `cd3b0967-1527-4428-ac3c-6aa5459cfaad`
- **source:** onboarding
- **slug:** `storico-hotel-italia-affile`
- **città:** Affile
- **indirizzo:** Viale dei Boschi, 28, 00028 Livata RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/storico-hotel-italia-affile
- **sito:** https://visitit.cyou/italy-monte-livata-r023ea
- **Google Maps:** https://maps.google.com/?cid=15823456430715127959&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/storico-hotel-italia-affile.it.html

### 27. Amaranto Hotel
- **id:** `ffadcb0c-9ba3-4ed5-954c-753f140abc83`
- **source:** onboarding
- **slug:** `amaranto-hotel-afragola`
- **città:** Afragola
- **indirizzo:** Traversa I Murillo di Cardito, 80021 Afragola NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/amaranto-hotel-afragola
- **sito:** http://www.hotelinapoli.it/home.html
- **Google Maps:** https://maps.google.com/?cid=488455001745684610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/amaranto-hotel-afragola.it.html

### 28. Life Hotel
- **id:** `1f958650-c459-41b8-bcc4-6e6c3a576daf`
- **source:** onboarding
- **slug:** `life-hotel-afragola`
- **città:** Afragola
- **indirizzo:** Via Salice, 20, 80021 Casalnuovo di Napoli NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/life-hotel-afragola
- **sito:** http://life-hotel.org.es/
- **Google Maps:** https://maps.google.com/?cid=18445961116970641501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/life-hotel-afragola.it.html

### 29. B&B Casa Cosmano
- **id:** `c50392b4-8bd0-4f2c-bd4a-f1162fcb071d`
- **source:** onboarding
- **slug:** `b-b-casa-cosmano-africo`
- **città:** Africo
- **indirizzo:** Traversa IV Contrada Caldara, 13, 89036 Brancaleone Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-cosmano-africo
- **sito:** http://www.casacosmano.it/
- **Google Maps:** https://maps.google.com/?cid=13205749207813362517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-cosmano-africo.it.html

### 30. Hotel Lungomare
- **id:** `587320b7-a260-4695-81c9-325aca757240`
- **source:** onboarding
- **slug:** `hotel-lungomare-africo`
- **città:** Africo
- **indirizzo:** Via Vittorio Emanuele III, 89036 Brancaleone Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lungomare-africo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14691548030350966672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lungomare-africo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

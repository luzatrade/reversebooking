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

## Batch 153 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La locanda del viandante
- **id:** `0b2e16f2-c2ff-4c6f-a40f-81f5bc7a5a5f`
- **source:** onboarding
- **slug:** `la-locanda-del-viandante-bellano`
- **città:** Bellano
- **indirizzo:** Via Taceno, 11, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-del-viandante-bellano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12414488096542883172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-del-viandante-bellano.it.html

### 2. Valle dei Mulini Rent Room&Apartments
- **id:** `cb9723cd-4da9-4781-8da1-19384af466b2`
- **source:** onboarding
- **slug:** `valle-dei-mulini-rent-room-apartments-bellano`
- **città:** Bellano
- **indirizzo:** via Colico, 28, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/valle-dei-mulini-rent-room-apartments-bellano
- **sito:** https://valledeimulinilakecomo.it/
- **Google Maps:** https://maps.google.com/?cid=12459136987463515652&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/valle-dei-mulini-rent-room-apartments-bellano.it.html

### 3. Villa Anita
- **id:** `b18c1721-a31b-46a2-824c-702147435b8e`
- **source:** onboarding
- **slug:** `villa-anita-bellano`
- **città:** Bellano
- **indirizzo:** Strada Nuova per Oro, 5-39, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-anita-bellano
- **sito:** http://www.villanita.lc.it/
- **Google Maps:** https://maps.google.com/?cid=14696937361284323589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-anita-bellano.it.html

### 4. Villa Marina
- **id:** `e0b9760d-d259-4284-8a8b-09512db9b3ed`
- **source:** onboarding
- **slug:** `villa-marina-bellano`
- **città:** Bellano
- **indirizzo:** SP72, 5, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marina-bellano
- **sito:** http://www.villamarinabellano.com/
- **Google Maps:** https://maps.google.com/?cid=4030712136284044982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marina-bellano.it.html

### 5. Villa Rêverie - Boutique Hotel
- **id:** `2ae98c28-3b41-4d00-93c5-2844ba8e28f7`
- **source:** onboarding
- **slug:** `villa-reverie-boutique-hotel-bellano`
- **città:** Bellano
- **indirizzo:** Via Lecco, 12, 23822 Bellano LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-reverie-boutique-hotel-bellano
- **sito:** https://www.villareverie.it/
- **Google Maps:** https://maps.google.com/?cid=9291414851622891466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-reverie-boutique-hotel-bellano.it.html

### 6. B&B Al Vicoletto
- **id:** `e0a6f70f-f169-4dd4-82ce-3c315deec247`
- **source:** onboarding
- **slug:** `b-b-al-vicoletto-bellante`
- **città:** Bellante
- **indirizzo:** Via Primo Riccitelli, 64020 Bellante TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vicoletto-bellante
- **sito:** https://www.bnbalvicolettobellante.it/
- **Google Maps:** https://maps.google.com/?cid=5820409354356498991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vicoletto-bellante.it.html

### 7. B&B La Villetta
- **id:** `cc745792-88ed-49c6-92d2-6431da3bf841`
- **source:** onboarding
- **slug:** `b-b-la-villetta-bellante`
- **città:** Bellante
- **indirizzo:** Via Colle Izzano, 95A, 64020 Bellante TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-villetta-bellante
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5070274651453994223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-villetta-bellante.it.html

### 8. Casale dei Ciliegi
- **id:** `2e875845-ce6e-4f10-ba0c-9d82bc57c091`
- **source:** onboarding
- **slug:** `casale-dei-ciliegi-bellante`
- **città:** Bellante
- **indirizzo:** Via Case Sparse, 64012 Floriano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-dei-ciliegi-bellante
- **sito:** http://www.casaledeiciliegi.it/
- **Google Maps:** https://maps.google.com/?cid=6775236785308733027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-dei-ciliegi-bellante.it.html

### 9. Dimora Morello
- **id:** `f1116a4a-d2e0-4fe2-873f-1e0a1b42f790`
- **source:** onboarding
- **slug:** `dimora-morello-bellante`
- **città:** Bellante
- **indirizzo:** Via della Stella, 21, 64027 Poggio Morello TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-morello-bellante
- **sito:** http://www.dimoramorello.com/
- **Google Maps:** https://maps.google.com/?cid=13320369935374709354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-morello-bellante.it.html

### 10. Il Casolare
- **id:** `95a9ce04-18b2-4003-8ae7-8f82bf61760d`
- **source:** onboarding
- **slug:** `il-casolare-bellante`
- **città:** Bellante
- **indirizzo:** Via Fonte a Collina, 421, 64012 Floriano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casolare-bellante
- **sito:** http://www.agriturismoilcasolare.com/
- **Google Maps:** https://maps.google.com/?cid=14794551912304597271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casolare-bellante.it.html

### 11. La Residenza di Campagna
- **id:** `d6c0a7ed-b7ce-4013-b807-3adcbb0f7c2d`
- **source:** onboarding
- **slug:** `la-residenza-di-campagna-bellante`
- **città:** Bellante
- **indirizzo:** Contrada Chiareto 35, 64020 Bellante TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-residenza-di-campagna-bellante
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=763641733131290369&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-residenza-di-campagna-bellante.it.html

### 12. Albergo La Conchiglia
- **id:** `9d0c2d6a-a49a-4267-8875-1e267ed5e26a`
- **source:** onboarding
- **slug:** `albergo-la-conchiglia-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Dalmazia, 12, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-conchiglia-bellaria-igea-marina
- **sito:** http://www.laconchigliahotel.it/
- **Google Maps:** https://maps.google.com/?cid=7034230122394609586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-conchiglia-bellaria-igea-marina.it.html

### 13. B&B Hotel Villa Nora
- **id:** `d90687e3-752d-473e-b73a-0a2757c77084`
- **source:** onboarding
- **slug:** `b-b-hotel-villa-nora-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Italia, 25, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-villa-nora-bellaria-igea-marina
- **sito:** https://villanora.it/
- **Google Maps:** https://maps.google.com/?cid=6272922220532155157&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-villa-nora-bellaria-igea-marina.it.html

### 14. Hotel Adria Bellaria
- **id:** `0dc23689-cef7-4d42-9428-871cdd1f2b20`
- **source:** onboarding
- **slug:** `hotel-adria-bellaria-adria`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Rovereto, 9, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-bellaria-adria
- **sito:** http://www.hoteladria.rn.it/
- **Google Maps:** https://maps.google.com/?cid=17578422868690714909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-bellaria-adria.it.html

### 15. Hotel Bellaria
- **id:** `bfcb7423-c62c-46e2-93f9-ba51f02435b7`
- **source:** onboarding
- **slug:** `hotel-bellaria-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Gradisca, 12, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellaria-bellaria-igea-marina
- **sito:** http://www.hotelbellariamare.it/
- **Google Maps:** https://maps.google.com/?cid=7444801403653134641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellaria-bellaria-igea-marina.it.html

### 16. Hotel Capanni
- **id:** `c183b1f5-d4ad-4cd2-93f0-90e88e560a1f`
- **source:** onboarding
- **slug:** `hotel-capanni-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Italia, 20, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capanni-bellaria-igea-marina
- **sito:** http://www.hotelcapanni.com/
- **Google Maps:** https://maps.google.com/?cid=17967919705287532359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capanni-bellaria-igea-marina.it.html

### 17. Hotel Gardenia Igea Marina
- **id:** `d7e55674-e663-42ad-ad24-cadf999e6b74`
- **source:** onboarding
- **slug:** `hotel-gardenia-igea-marina-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Alfonso Pinzon, 128, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gardenia-igea-marina-bellaria-igea-marina
- **sito:** https://www.hotelgardeniaigeamarina.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=12210236557805976811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gardenia-igea-marina-bellaria-igea-marina.it.html

### 18. Hotel Gradara
- **id:** `73099096-8c99-4d00-88b8-d3cbbcf76cf8`
- **source:** onboarding
- **slug:** `hotel-gradara-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Italia, 31, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gradara-bellaria-igea-marina
- **sito:** http://www.hotelgradara.com/
- **Google Maps:** https://maps.google.com/?cid=8851081244827749845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gradara-bellaria-igea-marina.it.html

### 19. Hotel Grado
- **id:** `55382d9f-7ff2-4b4b-86f5-30b4b41fb65d`
- **source:** onboarding
- **slug:** `hotel-grado-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Quinto Pittore, 30, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grado-bellaria-igea-marina
- **sito:** http://www.hotelgrado.it/
- **Google Maps:** https://maps.google.com/?cid=6889337920789844892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grado-bellaria-igea-marina.it.html

### 20. Hotel Italia
- **id:** `d8d408fd-515d-4cfa-8571-1e48a3f7641f`
- **source:** onboarding
- **slug:** `hotel-italia-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Alfonso Pinzon, 214, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-bellaria-igea-marina
- **sito:** http://www.h-italia.com/
- **Google Maps:** https://maps.google.com/?cid=301057478779001000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-bellaria-igea-marina.it.html

### 21. Hotel Mexico
- **id:** `9e07903d-c45f-4409-8cf4-727a5259d82c`
- **source:** onboarding
- **slug:** `hotel-mexico-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via dei Pioppi, 15, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mexico-bellaria-igea-marina
- **sito:** https://www.hotelmexico.net/?utm_source=google&utm_medium=organic&utm_campaign=googlemybusiness
- **Google Maps:** https://maps.google.com/?cid=7653503169878768967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mexico-bellaria-igea-marina.it.html

### 22. Hotel Milano Resort
- **id:** `e71f7a05-52e3-42d7-bcaa-f0fd892e9649`
- **source:** onboarding
- **slug:** `hotel-milano-resort-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Lungomare Cristoforo Colombo, 40, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-milano-resort-bellaria-igea-marina
- **sito:** https://www.milanoresort.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=4723398394962129647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-milano-resort-bellaria-igea-marina.it.html

### 23. Hotel Miranda
- **id:** `ed99fd4c-57d4-4e7f-9903-edadcbb91e96`
- **source:** onboarding
- **slug:** `hotel-miranda-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Italia, 23, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miranda-bellaria-igea-marina
- **sito:** http://www.albergomiranda.com/
- **Google Maps:** https://maps.google.com/?cid=5115492316306265600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miranda-bellaria-igea-marina.it.html

### 24. Hotel Nettuno Igea Marina
- **id:** `607d5a30-73e3-427f-b1a1-a7f72be75cde`
- **source:** onboarding
- **slug:** `hotel-nettuno-igea-marina-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Quinto Ennio, 2, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nettuno-igea-marina-bellaria-igea-marina
- **sito:** https://www.hotelnettunoigea.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5815251969259238977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nettuno-igea-marina-bellaria-igea-marina.it.html

### 25. Hotel Ornella Bellaria Igea Marina.
- **id:** `84c0e688-acba-4757-be4b-d175d4c0de66`
- **source:** onboarding
- **slug:** `hotel-ornella-bellaria-igea-marina-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Tito Maccio Plauto, 23, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ornella-bellaria-igea-marina-bellaria-igea-marina
- **sito:** https://hotel-ornella.com/
- **Google Maps:** https://maps.google.com/?cid=11108807854428116849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ornella-bellaria-igea-marina-bellaria-igea-marina.it.html

### 26. Hotel San Salvador Bellaria Igea Marina
- **id:** `5bb2e289-c4b4-43ef-bbc9-026cc4514858`
- **source:** onboarding
- **slug:** `hotel-san-salvador-bellaria-igea-marina-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via G. Lucilio, 8, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-salvador-bellaria-igea-marina-bellaria-igea-marina
- **sito:** https://www.hotelsansalvador.com/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=13515097197612666881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-salvador-bellaria-igea-marina-bellaria-igea-marina.it.html

### 27. Hotel Savini
- **id:** `3a00ea3f-64d2-466c-b323-0d7871706336`
- **source:** onboarding
- **slug:** `hotel-savini-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Alfonso Pinzon, 80, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-savini-bellaria-igea-marina
- **sito:** https://www.hotelsavini.it/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=4990882660038830743&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-savini-bellaria-igea-marina.it.html

### 28. Hotel Sorriso
- **id:** `b4453dd1-acff-40b2-80b0-222e100c60a4`
- **source:** onboarding
- **slug:** `hotel-sorriso-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Ala, 5, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sorriso-bellaria-igea-marina
- **sito:** http://www.hotel-sorriso.eu/
- **Google Maps:** https://maps.google.com/?cid=12600459189447660988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sorriso-bellaria-igea-marina.it.html

### 29. Hotel Teti | Igea Marina - Bellaria
- **id:** `c5fb2d38-b3fe-4704-b056-a0625c905bb9`
- **source:** onboarding
- **slug:** `hotel-teti-igea-marina-bellaria-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Alfonso Pinzon, 191, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-teti-igea-marina-bellaria-bellaria-igea-marina
- **sito:** http://www.hotelteti.info/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=3517073979728012001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-teti-igea-marina-bellaria-bellaria-igea-marina.it.html

### 30. Hotel Thea
- **id:** `602ab58e-9971-4cb7-95f3-38db57542ba7`
- **source:** onboarding
- **slug:** `hotel-thea-bellaria-igea-marina`
- **città:** Bellaria-Igea Marina
- **indirizzo:** Via Gaio Valerio Catullo, 10, 47814 Bellaria-Igea Marina RN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-thea-bellaria-igea-marina
- **sito:** https://www.hotelthea.com/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16560211541740272074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-thea-bellaria-igea-marina.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

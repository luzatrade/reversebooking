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

## Batch 133 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. My friend Umberto
- **id:** `8f9fe5dc-ab9c-455d-bd12-3339ad500cd2`
- **source:** onboarding
- **slug:** `my-friend-umberto-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Umberto I, 37, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/my-friend-umberto-barcellona-pozzo-di-gotto
- **sito:** https://myfriendexperience.com/my_friend_umberto/
- **Google Maps:** https://maps.google.com/?cid=14035617652911934467&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/my-friend-umberto-barcellona-pozzo-di-gotto.it.html

### 2. Residence Mareblu
- **id:** `2505178a-a53f-4a4d-96b2-c9bd19eb9bbf`
- **source:** onboarding
- **slug:** `residence-mareblu-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Stretto I Bartolella, 38, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-mareblu-barcellona-pozzo-di-gotto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=569235701396959057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-mareblu-barcellona-pozzo-di-gotto.it.html

### 3. Seme d'Arancia ::: Bed & Breakfast
- **id:** `febf5eaf-56ce-4448-b3bf-f3f09757835d`
- **source:** onboarding
- **slug:** `seme-d-arancia-bed-breakfast-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Operai, 50, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/seme-d-arancia-bed-breakfast-barcellona-pozzo-di-gotto
- **sito:** https://hotelsit.cyou/seme-arancia-x2jf33
- **Google Maps:** https://maps.google.com/?cid=4892333290804757789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/seme-d-arancia-bed-breakfast-barcellona-pozzo-di-gotto.it.html

### 4. Unico Hotel
- **id:** `2376b3e3-a59d-478e-94e4-5311b7696a21`
- **source:** onboarding
- **slug:** `unico-hotel-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Operai, 193, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/unico-hotel-barcellona-pozzo-di-gotto
- **sito:** https://www.unicohotel191.com/
- **Google Maps:** https://maps.google.com/?cid=18134924625297859542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/unico-hotel-barcellona-pozzo-di-gotto.it.html

### 5. Villa Manno
- **id:** `22179382-f03a-4818-bc07-c24df3b93dcb`
- **source:** onboarding
- **slug:** `villa-manno-barcellona-pozzo-di-gotto`
- **città:** Barcellona Pozzo di Gotto
- **indirizzo:** Via Ragusa, 31/2, 98051 Barcellona Pozzo di Gotto ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-manno-barcellona-pozzo-di-gotto
- **sito:** http://www.villamanno.it/
- **Google Maps:** https://maps.google.com/?cid=7787019162681861623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-manno-barcellona-pozzo-di-gotto.it.html

### 6. Andante Drassanes
- **id:** `ef509fdb-6b35-4ee0-895f-ad1103f54a34`
- **source:** onboarding
- **slug:** `andante-drassanes-barcelona`
- **città:** Barcelona
- **indirizzo:** Av. de les Drassanes, 23, Ciutat Vella, 08001 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/andante-drassanes-barcelona
- **sito:** http://www.andantehotel.com/
- **Google Maps:** https://maps.google.com/?cid=13441303751432449265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/andante-drassanes-barcelona.it.html

### 7. Dorma Plaza Catalunya
- **id:** `ddce8529-d077-430b-a372-e2bc5474b6d3`
- **source:** onboarding
- **slug:** `dorma-plaza-catalunya-barcelona`
- **città:** Barcelona
- **indirizzo:** Ronda de la Univ., 18, Eixample, 08007 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dorma-plaza-catalunya-barcelona
- **sito:** https://www.eurostarshotels.com/dorma-plaza-catalunya.html?referer_code=lb0gg00yx&utm_source=google&utm_medium=business&utm_campaign=lb0gg00yx
- **Google Maps:** https://maps.google.com/?cid=8011685645120984051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dorma-plaza-catalunya-barcelona.it.html

### 8. Hotel Barcelona Center
- **id:** `913ec241-70d7-44ae-a7b9-4674ad3a8234`
- **source:** onboarding
- **slug:** `hotel-barcelona-center-barcelona`
- **città:** Barcelona
- **indirizzo:** Calle de Balmes, 103, floor 7, Eixample, 08008 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barcelona-center-barcelona
- **sito:** http://www.hotelescenter.es/hotel-barcelona-center/
- **Google Maps:** https://maps.google.com/?cid=2278544435138086792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barcelona-center-barcelona.it.html

### 9. Hotel Barcelona Universal
- **id:** `56a59b8e-a076-468b-a620-a1f93f6f19c7`
- **source:** onboarding
- **slug:** `hotel-barcelona-universal-barcelona`
- **città:** Barcelona
- **indirizzo:** Avinguda del Paral·lel, 76-80, Ciutat Vella, 08001 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-barcelona-universal-barcelona
- **sito:** https://www.hotelbarcelonauniversal.com/
- **Google Maps:** https://maps.google.com/?cid=12751333730004890199&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-barcelona-universal-barcelona.it.html

### 10. Hotel Casa Sagnier
- **id:** `c4c4f953-3db2-41cd-b270-8451ad2eb17f`
- **source:** onboarding
- **slug:** `hotel-casa-sagnier-barcelona`
- **città:** Barcelona
- **indirizzo:** Rambla de Catalunya, 104, Eixample, 08008 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-casa-sagnier-barcelona
- **sito:** https://hotelcasasagnier.com/
- **Google Maps:** https://maps.google.com/?cid=6447701783803994436&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-casa-sagnier-barcelona.it.html

### 11. Hotel Ginebra
- **id:** `65cc53a4-a412-4da9-ad8b-97b59767c1a0`
- **source:** onboarding
- **slug:** `hotel-ginebra-barcelona`
- **città:** Barcelona
- **indirizzo:** Rambla de Catalunya, 1, 3 - 1, Eixample, 08007 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ginebra-barcelona
- **sito:** http://www.hotelginebra.com.es/
- **Google Maps:** https://maps.google.com/?cid=7354855037820651021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ginebra-barcelona.it.html

### 12. Hotel Granvia
- **id:** `1c598c2c-3dbc-4b6c-9d6f-50457ed836e9`
- **source:** onboarding
- **slug:** `hotel-granvia-barcelona`
- **città:** Barcelona
- **indirizzo:** Gran Via de les Corts Catalanes, 642, Eixample, 08007 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-granvia-barcelona
- **sito:** https://www.hotelgranvia.com/en
- **Google Maps:** https://maps.google.com/?cid=13076558266125397610&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-granvia-barcelona.it.html

### 13. Hotel Jazz
- **id:** `0b8d8503-8c8c-4896-9e94-ebd81e73c9c1`
- **source:** onboarding
- **slug:** `hotel-jazz-barcelona`
- **città:** Barcelona
- **indirizzo:** Carrer de Pelai, 3 Parking:, Ronda de la Univ., 4, Eixample, 08001 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-jazz-barcelona
- **sito:** https://www.hoteljazz.com/
- **Google Maps:** https://maps.google.com/?cid=3699956670253297720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-jazz-barcelona.it.html

### 14. Hotel Praktik Rambla
- **id:** `df2634dc-5b84-4f5c-914d-d4f243949e41`
- **source:** onboarding
- **slug:** `hotel-praktik-rambla-barcelona`
- **città:** Barcelona
- **indirizzo:** Rambla de Catalunya, 27, Eixample, 08007 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-praktik-rambla-barcelona
- **sito:** http://hotelpraktikrambla.com/es/?utm_source=google&utm_medium=gbp&utm_campaign=google_business_profile&utm_content=pratik_rambla_listing
- **Google Maps:** https://maps.google.com/?cid=16079706986328460970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-praktik-rambla-barcelona.it.html

### 15. Hotel SERHS Rivoli Rambla Barcelona
- **id:** `faf7f42e-f086-4f6b-a8fa-ae180416d34d`
- **source:** onboarding
- **slug:** `hotel-serhs-rivoli-rambla-barcelona-barcelona`
- **città:** Barcelona
- **indirizzo:** La Rambla, 128, Ciutat Vella, 08002 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-serhs-rivoli-rambla-barcelona-barcelona
- **sito:** https://www.hotelserhsrivolirambla.com/
- **Google Maps:** https://maps.google.com/?cid=1566822198615977550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-serhs-rivoli-rambla-barcelona-barcelona.it.html

### 16. Hotel Sixties
- **id:** `a0d7dace-2de8-412b-a4d7-cf65d074c455`
- **source:** onboarding
- **slug:** `hotel-sixties-barcelona`
- **città:** Barcelona
- **indirizzo:** Passatge de Gutenberg, 7, Ciutat Vella, 08001 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sixties-barcelona
- **sito:** https://www.hotelsixties.com/
- **Google Maps:** https://maps.google.com/?cid=8405150250420980151&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sixties-barcelona.it.html

### 17. Lamaro Hotel Barcelona
- **id:** `354238ae-873b-40a1-92eb-4592d1070600`
- **source:** onboarding
- **slug:** `lamaro-hotel-barcelona-barcelona`
- **città:** Barcelona
- **indirizzo:** Av. de la Catedral, 7, Ciutat Vella, 08002 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lamaro-hotel-barcelona-barcelona
- **sito:** https://lamarohotel.com/?utm_source=google&utm_medium=organic&utm_campaign=google-my-business-lamaro
- **Google Maps:** https://maps.google.com/?cid=1790530985124399914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lamaro-hotel-barcelona-barcelona.it.html

### 18. Musik Boutique Hotel
- **id:** `6083fc83-401b-4dcb-9984-0ab91cd66e12`
- **source:** onboarding
- **slug:** `musik-boutique-hotel-barcelona`
- **città:** Barcelona
- **indirizzo:** Carrer de Sant Pere Més Baix, 62, Ciutat Vella, 08003 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/musik-boutique-hotel-barcelona
- **sito:** https://musikboutiquehotel.com/?utm_source=mybusiness&utm_medium=organic&utm_campaign=perfilgmb
- **Google Maps:** https://maps.google.com/?cid=4243173507241206770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/musik-boutique-hotel-barcelona.it.html

### 19. Olivia Balmes Hotel
- **id:** `b41ad6c0-ed49-44a2-ae26-894dfcf199b1`
- **source:** onboarding
- **slug:** `olivia-balmes-hotel-barcelona`
- **città:** Barcelona
- **indirizzo:** Carrer de Balmes, 117, 99, Eixample, 08008 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/olivia-balmes-hotel-barcelona
- **sito:** http://www.oliviabalmeshotel.com/
- **Google Maps:** https://maps.google.com/?cid=1780365672808505647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/olivia-balmes-hotel-barcelona.it.html

### 20. Oriente Atiram Hotels Barcelona
- **id:** `9b11d479-3f83-4609-9729-bc09b2ab8756`
- **source:** onboarding
- **slug:** `oriente-atiram-hotels-barcelona-barcelona`
- **città:** Barcelona
- **indirizzo:** Rambla dels Caputxins, 45, Ciutat Vella, 08002 Barcelona
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oriente-atiram-hotels-barcelona-barcelona
- **sito:** https://www.atiramhotels.com/ca/hotels/barcelona/hotel-oriente-atiram-ramblas/
- **Google Maps:** https://maps.google.com/?cid=10420441063847570658&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oriente-atiram-hotels-barcelona-barcelona.it.html

### 21. Agriturismo Ai Monti
- **id:** `e7149643-6972-4b16-8e0b-f76a9c3c7912`
- **source:** onboarding
- **slug:** `agriturismo-ai-monti-barcis`
- **città:** Barcis
- **indirizzo:** Località Roppe, 8, 33080 Barcis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-monti-barcis
- **sito:** http://www.aimonti.it/
- **Google Maps:** https://maps.google.com/?cid=15833826655222460185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-monti-barcis.it.html

### 22. Albergo Diffuso Lago di Barcis e Dolomiti Friulane
- **id:** `307f05e1-b60b-41b6-afc2-370b62df511a`
- **source:** onboarding
- **slug:** `albergo-diffuso-lago-di-barcis-e-dolomiti-friula-barcis`
- **città:** Barcis
- **indirizzo:** Via Giuseppe Garibaldi, 13, 33080 Barcis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-diffuso-lago-di-barcis-e-dolomiti-friula-barcis
- **sito:** http://www.albergodiffusobarcis.it/
- **Google Maps:** https://maps.google.com/?cid=5917645440421384399&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-diffuso-lago-di-barcis-e-dolomiti-friula-barcis.it.html

### 23. Albergo Regina
- **id:** `57221979-876a-413c-a69b-daff1b45fb71`
- **source:** onboarding
- **slug:** `albergo-regina-barcis`
- **città:** Barcis
- **indirizzo:** Piazzale della Puppa, 2, 33081 Piancavallo PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-regina-barcis
- **sito:** https://www.foxytravel.it/piancavallo-hotel-regina.html
- **Google Maps:** https://maps.google.com/?cid=4374151044327731478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-regina-barcis.it.html

### 24. Residence Belvedere - Barcis Holiday Rooms
- **id:** `dde863f5-03da-46c8-a97b-d014c6165762`
- **source:** onboarding
- **slug:** `residence-belvedere-barcis-holiday-rooms-barcis`
- **città:** Barcis
- **indirizzo:** Via Tofane, 4, 33080 Barcis PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-belvedere-barcis-holiday-rooms-barcis
- **sito:** https://www.barcisholidayrooms.com/
- **Google Maps:** https://maps.google.com/?cid=8095549107198490825&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-belvedere-barcis-holiday-rooms-barcis.it.html

### 25. B&B Vecchio Torchio
- **id:** `3c844a87-b8dd-4072-887b-e5667669a41e`
- **source:** onboarding
- **slug:** `b-b-vecchio-torchio-bard`
- **città:** Bard
- **indirizzo:** Via Vittorio Emanuele II, 28, 11020 Bard AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-vecchio-torchio-bard
- **sito:** http://www.vecchiotorchio.it/
- **Google Maps:** https://maps.google.com/?cid=9758782853976330653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-vecchio-torchio-bard.it.html

### 26. Chambres d'Hôtes casa Margherita
- **id:** `4b031d39-3d3c-467a-91ad-a3b71ef5508f`
- **source:** onboarding
- **slug:** `chambres-d-hotes-casa-margherita-bard`
- **città:** Bard
- **indirizzo:** Frazione Tilly, 131, 11020 Tilly AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chambres-d-hotes-casa-margherita-bard
- **sito:** http://www.casamargheritavda.com/
- **Google Maps:** https://maps.google.com/?cid=13897771766699200801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chambres-d-hotes-casa-margherita-bard.it.html

### 27. Dimora Gilles
- **id:** `0ae84505-f253-40c4-8f90-713f9ac6bee8`
- **source:** onboarding
- **slug:** `dimora-gilles-bard`
- **città:** Bard
- **indirizzo:** Via Vittorio Emanuele II, 81, 11020 Bard AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-gilles-bard
- **sito:** https://www.dimoragilles.com/
- **Google Maps:** https://maps.google.com/?cid=11545440865997401384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-gilles-bard.it.html

### 28. Hotel Ad Gallias
- **id:** `28e0fe17-567c-4092-8d53-8846617b8eb4`
- **source:** onboarding
- **slug:** `hotel-ad-gallias-bard`
- **città:** Bard
- **indirizzo:** Via Vittorio Emanuele II, 5/7, 11020 Bard AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ad-gallias-bard
- **sito:** http://www.hoteladgallias.com/
- **Google Maps:** https://maps.google.com/?cid=4367557848701568656&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ad-gallias-bard.it.html

### 29. Hôtel Cavour et des Officiers
- **id:** `7416c86b-f067-459a-b114-12901b27d38d`
- **source:** onboarding
- **slug:** `hotel-cavour-et-des-officiers-bard`
- **città:** Bard
- **indirizzo:** Via Vittorio Emanuele II, 85, 11020 Bard AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavour-et-des-officiers-bard
- **sito:** https://hotelcavour.fortedibard.it/
- **Google Maps:** https://maps.google.com/?cid=17351162606714821605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavour-et-des-officiers-bard.it.html

### 30. Lo Sougnet
- **id:** `9cf944bc-eced-488e-8d90-cd5dd2e9e1c4`
- **source:** onboarding
- **slug:** `lo-sougnet-bard`
- **città:** Bard
- **indirizzo:** Fraz, Borgata Charvaz, 6, 11020 Hône AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lo-sougnet-bard
- **sito:** https://www.lo-sougnet.com/
- **Google Maps:** https://maps.google.com/?cid=1458607490869580437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lo-sougnet-bard.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

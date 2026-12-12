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

## Batch 509 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. In Curti 1913
- **id:** `3b56f534-82cf-4c21-bf21-6322f9f9e0ba`
- **source:** onboarding
- **slug:** `in-curti-1913-parabiago`
- **città:** Parabiago
- **indirizzo:** Via Paolo Castelnovo, 28, 20015 Parabiago MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/in-curti-1913-parabiago
- **sito:** http://www.incurti1913.it/it
- **Google Maps:** https://maps.google.com/?cid=8435975033552873466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/in-curti-1913-parabiago.it.html

### 2. Agriturismo Terra e Lago
- **id:** `307dedc4-c9c7-41d0-a018-c7f82a6300a4`
- **source:** onboarding
- **slug:** `agriturismo-terra-e-lago-berzo-san-fermo`
- **città:** Paratico
- **indirizzo:** Via Giuseppe Garibaldi, 40, 25030 Paratico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-e-lago-berzo-san-fermo
- **sito:** https://www.terraelago.it/
- **Google Maps:** https://maps.google.com/?cid=4116208344391708259&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-e-lago-berzo-san-fermo.it.html

### 3. Albergo Stazione
- **id:** `c4c6c915-12ad-402c-87de-9fc288d65880`
- **source:** onboarding
- **slug:** `albergo-stazione-adrara-san-martino`
- **città:** Paratico
- **indirizzo:** Via Roma, 12, 25030 Paratico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-stazione-adrara-san-martino
- **sito:** http://www.hotelstazioneparatico.it/
- **Google Maps:** https://maps.google.com/?cid=6686145520596760547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-stazione-adrara-san-martino.it.html

### 4. Hotel & Residence Ulivi
- **id:** `fdaa25fa-c714-430b-81c6-d7e68784e6d0`
- **source:** onboarding
- **slug:** `hotel-residence-ulivi-adrara-san-martino`
- **città:** Paratico
- **indirizzo:** Viale A. Madruzza, 11, 25030 Paratico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-ulivi-adrara-san-martino
- **sito:** http://www.ulivihotel.it/
- **Google Maps:** https://maps.google.com/?cid=4712591354779048538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-ulivi-adrara-san-martino.it.html

### 5. Lake and More Suite Hotel
- **id:** `1d5e0f00-3724-4009-8d29-429121057c0e`
- **source:** onboarding
- **slug:** `lake-and-more-suite-hotel-paratico`
- **città:** Paratico
- **indirizzo:** Via XXIV Maggio, 40, 25030 Paratico BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-and-more-suite-hotel-paratico
- **sito:** https://lakeandmorehotel.it/
- **Google Maps:** https://maps.google.com/?cid=1842669145238030302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-and-more-suite-hotel-paratico.it.html

### 6. Grandinetti Hotel Ristorante Bar
- **id:** `3ac4e66b-67a5-46c4-926c-f9d82d9c4e1d`
- **source:** onboarding
- **slug:** `grandinetti-hotel-ristorante-bar-albi`
- **città:** Parenti
- **indirizzo:** Contrada da Bocca di Piazza, 1, 87040 Parenti CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grandinetti-hotel-ristorante-bar-albi
- **sito:** https://hotelgrandinetti.top/
- **Google Maps:** https://maps.google.com/?cid=11165477440351357002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grandinetti-hotel-ristorante-bar-albi.it.html

### 7. Pepè Accommodation Bed and breakfast
- **id:** `2e752ee9-0ae7-4000-8d31-effff3731165`
- **source:** onboarding
- **slug:** `pepe-accommodation-bed-and-breakfast-parghelia`
- **città:** Parghelia
- **indirizzo:** Via Trento, 4, 89861 Parghelia VV, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pepe-accommodation-bed-and-breakfast-parghelia
- **sito:** https://www.pepeaccommodation.it/
- **Google Maps:** https://maps.google.com/?cid=9192840036938670524&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pepe-accommodation-bed-and-breakfast-parghelia.it.html

### 8. Britannique Hotel - Paris Centre
- **id:** `cd983152-20a2-452f-8d2d-8a106fccd1e3`
- **source:** onboarding
- **slug:** `britannique-hotel-paris-centre-paris`
- **città:** Paris
- **indirizzo:** 20 Av. Victoria, 75001 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/britannique-hotel-paris-centre-paris
- **sito:** https://hotel-britannique.fr/
- **Google Maps:** https://maps.google.com/?cid=2692884536459320219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/britannique-hotel-paris-centre-paris.it.html

### 9. Europe Saint Séverin Hotel - Paris Centre
- **id:** `cb31e49e-4ce4-4e99-a8e4-e87e0862410d`
- **source:** onboarding
- **slug:** `europe-saint-severin-hotel-paris-centre-paris`
- **città:** Paris
- **indirizzo:** 38-40 Rue Saint-Séverin, 75005 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/europe-saint-severin-hotel-paris-centre-paris
- **sito:** http://www.hoteleurope.net/
- **Google Maps:** https://maps.google.com/?cid=515646469850305324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/europe-saint-severin-hotel-paris-centre-paris.it.html

### 10. Grand Hôtel de Paris
- **id:** `87fb5586-1eb0-4800-9acf-6a7e9b199fab`
- **source:** onboarding
- **slug:** `grand-hotel-de-paris-paris`
- **città:** Paris
- **indirizzo:** 72 Bd de Strasbourg, 75010 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-de-paris-paris
- **sito:** https://www.grand-hotel-paris.com/
- **Google Maps:** https://maps.google.com/?cid=13989234426379213086&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-de-paris-paris.it.html

### 11. Hôtel du Centre
- **id:** `8019ee0d-02dc-459f-8694-219d2bfe763c`
- **source:** onboarding
- **slug:** `hotel-du-centre-paris`
- **città:** Paris
- **indirizzo:** 112 Rue de Charenton, 75012 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-centre-paris
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7084198925150322234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-centre-paris.it.html

### 12. Hôtel du Centre - hôtel Paris Amore
- **id:** `8547e24f-24d9-44b3-9033-3ad1b9fe7bea`
- **source:** onboarding
- **slug:** `hotel-du-centre-hotel-paris-amore-paris`
- **città:** Paris
- **indirizzo:** 63 Rue du Faubourg du Temple, 75010 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-centre-hotel-paris-amore-paris
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3105271073432398727&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-centre-hotel-paris-amore-paris.it.html

### 13. Hotel du Sentier
- **id:** `8a4f1e60-792b-4f16-b31d-acf70386e965`
- **source:** onboarding
- **slug:** `hotel-du-sentier-paris`
- **città:** Paris
- **indirizzo:** 48 Rue du Caire, 75002 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-du-sentier-paris
- **sito:** https://hoteldusentier.com/
- **Google Maps:** https://maps.google.com/?cid=7745091372447648492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-du-sentier-paris.it.html

### 14. Hôtel Duo
- **id:** `be2d8bf2-d1b4-4f8b-987e-c07c7ab648d3`
- **source:** onboarding
- **slug:** `hotel-duo-paris`
- **città:** Paris
- **indirizzo:** 11 Rue du Temple, 75004 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-duo-paris
- **sito:** http://www.duo-paris.com/
- **Google Maps:** https://maps.google.com/?cid=7432672369455791588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-duo-paris.it.html

### 15. Hôtel Elixir Paris
- **id:** `cab73391-c4f9-466a-a25f-2e9de8920c53`
- **source:** onboarding
- **slug:** `hotel-elixir-paris-paris`
- **città:** Paris
- **indirizzo:** 7 Rue Jean Lantier, 75001 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elixir-paris-paris
- **sito:** http://hotelelixir.com/
- **Google Maps:** https://maps.google.com/?cid=6727578640877262327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elixir-paris-paris.it.html

### 16. Hotel La Ville
- **id:** `11a37dd7-7256-4bcd-b6db-7691793f71b4`
- **source:** onboarding
- **slug:** `hotel-la-ville-paris`
- **città:** Paris
- **indirizzo:** 70 Rue de Rivoli, 75004 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-ville-paris
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17719575129021605213&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-ville-paris.it.html

### 17. Hôtel Le 123 Sébastopol - Astotel
- **id:** `5f5c182e-114c-430a-b1f9-bd8e01c16ff8`
- **source:** onboarding
- **slug:** `hotel-le-123-sebastopol-astotel-paris`
- **città:** Paris
- **indirizzo:** 123 Bd de Sébastopol, 75002 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-123-sebastopol-astotel-paris
- **sito:** https://www.astotel.com/hotel/hotel-le-123-sebastopol/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness_123sebastopol
- **Google Maps:** https://maps.google.com/?cid=3977910595143151980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-123-sebastopol-astotel-paris.it.html

### 18. Hôtel Les Rives Oceanik
- **id:** `093d9e11-6748-493b-b56a-c3fb1f249231`
- **source:** onboarding
- **slug:** `hotel-les-rives-oceanik-paris`
- **città:** Paris
- **indirizzo:** 29 Rue Gay-Lussac, 75005 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-les-rives-oceanik-paris
- **sito:** https://www.lesrivesoceanik.com/fr/
- **Google Maps:** https://maps.google.com/?cid=5035641479882866696&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-les-rives-oceanik-paris.it.html

### 19. Hôtel Maison Mère
- **id:** `2c906f08-197e-4408-b254-3764c150c6d7`
- **source:** onboarding
- **slug:** `hotel-maison-mere-paris`
- **città:** Paris
- **indirizzo:** 7 Rue Mayran, 75009 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-maison-mere-paris
- **sito:** https://www.maisonmere.co/
- **Google Maps:** https://maps.google.com/?cid=12118262515622180987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-maison-mere-paris.it.html

### 20. Hôtel Malte - Astotel
- **id:** `0f992735-4e32-44b9-87fc-b6a02c158346`
- **source:** onboarding
- **slug:** `hotel-malte-astotel-paris`
- **città:** Paris
- **indirizzo:** 63 Rue de Richelieu, 75002 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-malte-astotel-paris
- **sito:** https://www.astotel.com/hotel/hotel-malte/?utm_source=google&utm_medium=organic&utm_campaign=mybusiness_malte
- **Google Maps:** https://maps.google.com/?cid=14356693569718850484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-malte-astotel-paris.it.html

### 21. Hôtel National des Arts et Métiers
- **id:** `c272d066-e8f9-41b9-9f63-aa7505d7d369`
- **source:** onboarding
- **slug:** `hotel-national-des-arts-et-metiers-paris`
- **città:** Paris
- **indirizzo:** 243 Rue Saint-Martin, 75003 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-national-des-arts-et-metiers-paris
- **sito:** http://www.hotelnational.paris/
- **Google Maps:** https://maps.google.com/?cid=3224502003362429050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-national-des-arts-et-metiers-paris.it.html

### 22. Hôtel Novotel Paris les Halles
- **id:** `574b2c32-cac7-4a35-bddf-ad5212239f41`
- **source:** onboarding
- **slug:** `hotel-novotel-paris-les-halles-paris`
- **città:** Paris
- **indirizzo:** 8 Pl. Marguerite de Navarre, 75001 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-novotel-paris-les-halles-paris
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=0785&merchantid=seo-maps-FR-0785&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=1505405979572992547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-novotel-paris-les-halles-paris.it.html

### 23. SO/ Paris Hotel
- **id:** `697f29c9-8926-4ed7-8ce9-9c5a283f6d12`
- **source:** onboarding
- **slug:** `so-paris-hotel-paris`
- **città:** Paris
- **indirizzo:** 10 Rue Agrippa d'Aubigné, 75004 Paris
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/so-paris-hotel-paris
- **sito:** https://so-hotels.com/en/paris/?utm_source=google&utm_medium=organic&utm_campaign=gmb-website&utm_content=website_button
- **Google Maps:** https://maps.google.com/?cid=12960287425157634471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/so-paris-hotel-paris.it.html

### 24. Al Centro Storico
- **id:** `0959f585-257d-42bd-bc85-e7acee2a2178`
- **source:** onboarding
- **slug:** `al-centro-storico-parma`
- **città:** Parma
- **indirizzo:** Via Madre Anna Maria Adorni, 16, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-centro-storico-parma
- **sito:** http://www.bb-centrostorico.it/
- **Google Maps:** https://maps.google.com/?cid=4768341316974120757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-centro-storico-parma.it.html

### 25. Alamiré R&B - Suites & Studios
- **id:** `cdb35738-ca75-434e-9fee-e678d714b6c8`
- **source:** onboarding
- **slug:** `alamire-r-b-suites-studios-parma`
- **città:** Parma
- **indirizzo:** Borgo Montassù, 3, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alamire-r-b-suites-studios-parma
- **sito:** https://www.alamireparma.it/
- **Google Maps:** https://maps.google.com/?cid=3180046163773335892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alamire-r-b-suites-studios-parma.it.html

### 26. Albergo Brenta
- **id:** `6a97ee60-9d51-4caa-afe0-67c9d45c97e1`
- **source:** onboarding
- **slug:** `albergo-brenta-parma`
- **città:** Parma
- **indirizzo:** G.B.Borghesi, 12, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-brenta-parma
- **sito:** http://www.hotelbrenta.it/
- **Google Maps:** https://maps.google.com/?cid=13659815088456718329&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-brenta-parma.it.html

### 27. Albergo Il Gufo
- **id:** `65d506d9-ae6d-4a18-b822-0dd831f734c8`
- **source:** onboarding
- **slug:** `albergo-il-gufo-casalmaggiore`
- **città:** Parma
- **indirizzo:** Str. Chiesa di Roncopascolo, 35, 43126 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-gufo-casalmaggiore
- **sito:** http://www.albergoilgufo.it/
- **Google Maps:** https://maps.google.com/?cid=10959850923838925525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-gufo-casalmaggiore.it.html

### 28. Albergo Ristorante Leon d'Oro
- **id:** `283f6699-cc4d-48e1-8556-eedda95d2e95`
- **source:** onboarding
- **slug:** `albergo-ristorante-leon-d-oro-brescello`
- **città:** Parma
- **indirizzo:** Viale Antonio Fratti, 4, 43121 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-leon-d-oro-brescello
- **sito:** http://www.leondoroparma.com/
- **Google Maps:** https://maps.google.com/?cid=13317438145858932970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-leon-d-oro-brescello.it.html

### 29. B&B A Casa Mia
- **id:** `0975ff75-84d0-4874-9eca-a143f86adbc8`
- **source:** onboarding
- **slug:** `b-b-a-casa-mia-casalmaggiore`
- **città:** Parma
- **indirizzo:** Via Maria Callas, 15, 43122 Parma PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-mia-casalmaggiore
- **sito:** https://www.instagram.com/bnb_a_casa_mia_parma?igsh=NWRpODQ2NHVubHZt
- **Google Maps:** https://maps.google.com/?cid=15584307090530375663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-mia-casalmaggiore.it.html

### 30. B&B A Parma Duomo
- **id:** `e37ab4ec-9522-4259-95f1-bc24806595b9`
- **source:** onboarding
- **slug:** `b-b-a-parma-duomo-parma`
- **città:** Parma
- **indirizzo:** Str. Sant'Anna, 12, 43121 Parma PR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-parma-duomo-parma
- **sito:** http://www.bbparma-centro.it/
- **Google Maps:** https://maps.google.com/?cid=7075191329384998465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-parma-duomo-parma.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

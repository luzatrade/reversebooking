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

## Batch 125 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La Dimora del Principe
- **id:** `5479a28d-b5a4-41c5-8628-a7b20153a87e`
- **source:** onboarding
- **slug:** `la-dimora-del-principe-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Via F. Monaldeschi, 13, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-principe-bagnoregio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4820893966781691283&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-principe-bagnoregio.it.html

### 2. Palazzo Mazzini
- **id:** `78cfe61f-16a7-4ea6-ba43-d642f1ea458f`
- **source:** onboarding
- **slug:** `palazzo-mazzini-bagnoregio`
- **città:** Bagnoregio
- **indirizzo:** Corso Giuseppe Mazzini, 71, 01022 Bagnoregio VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-mazzini-bagnoregio
- **sito:** https://www.palazzomazzini.net/
- **Google Maps:** https://maps.google.com/?cid=1266995410040101962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-mazzini-bagnoregio.it.html

### 3. Albergo Piccolo Hotel
- **id:** `86de13a0-30cb-4ba6-b2d0-474351fe7640`
- **source:** onboarding
- **slug:** `albergo-piccolo-hotel-bagolino`
- **città:** Bagolino
- **indirizzo:** Via Cerreto, 6, 25072 Bagolino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-piccolo-hotel-bagolino
- **sito:** https://www.piccolohotelbagolino.it/
- **Google Maps:** https://maps.google.com/?cid=12333715161215639788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-piccolo-hotel-bagolino.it.html

### 4. Albergo Ristorante Bar Gelateria "Al Tempo Perduto"
- **id:** `df6a8284-e39a-4a5a-bd11-489f5d368260`
- **source:** onboarding
- **slug:** `albergo-ristorante-bar-gelateria-al-tempo-perdut-bagolino`
- **città:** Bagolino
- **indirizzo:** Via S. Rocco, 46, 25072 Bagolino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bar-gelateria-al-tempo-perdut-bagolino
- **sito:** http://www.altempoperduto.it/
- **Google Maps:** https://maps.google.com/?cid=14481996232768081770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bar-gelateria-al-tempo-perdut-bagolino.it.html

### 5. B&B COCCINELLA
- **id:** `5a9ffa25-078d-46a3-a8cd-f19c58c86dd2`
- **source:** onboarding
- **slug:** `b-b-coccinella-bagolino`
- **città:** Bagolino
- **indirizzo:** Via Caduti, 136, 25072 Ponte Caffaro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-coccinella-bagolino
- **sito:** http://bbcoccinella.it/
- **Google Maps:** https://maps.google.com/?cid=6435385319490879444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-coccinella-bagolino.it.html

### 6. Bed And Breakfast El Piastrol
- **id:** `a0657609-6310-4434-82fb-0bd545919064`
- **source:** onboarding
- **slug:** `bed-and-breakfast-el-piastrol-bagolino`
- **città:** Bagolino
- **indirizzo:** Via Fioravante Moreschi, 42, 25072 Bagolino BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-el-piastrol-bagolino
- **sito:** https://bed-and-breakfast-el-piastrol.italyfun.top/
- **Google Maps:** https://maps.google.com/?cid=17461074799553399838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-el-piastrol-bagolino.it.html

### 7. Ostello
- **id:** `4e5c74ce-90c0-4035-b955-1797f6e5bb34`
- **source:** onboarding
- **slug:** `ostello-bagolino`
- **città:** Bagolino
- **indirizzo:** Via dei Quadri Ⅱ, 2, 25072 Ponte Caffaro BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-bagolino
- **sito:** https://www.ostellosullago.com/
- **Google Maps:** https://maps.google.com/?cid=17721563720748173675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-bagolino.it.html

### 8. Affittacamere Le Nonne
- **id:** `76eb7a9f-f847-4196-a70f-7f7a19291e54`
- **source:** onboarding
- **slug:** `affittacamere-le-nonne-baia-e-latina`
- **città:** Baia e Latina
- **indirizzo:** Vico Borrelli, 81051 Statigliano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-le-nonne-baia-e-latina
- **sito:** https://affittacamere-le-nonne.tipsitaly.top/
- **Google Maps:** https://maps.google.com/?cid=6749812808432848600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-le-nonne-baia-e-latina.it.html

### 9. La Corte Dei Limoni
- **id:** `67d54c52-4ea3-4c43-8f90-411c1745fc93`
- **source:** onboarding
- **slug:** `la-corte-dei-limoni-baiano`
- **città:** Baiano
- **indirizzo:** Via Libertà, 41, 83022 Baiano AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-dei-limoni-baiano
- **sito:** https://cortedeilimoni.com/
- **Google Maps:** https://maps.google.com/?cid=13827479620698264701&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-dei-limoni-baiano.it.html

### 10. Agrirelais La Bolla
- **id:** `38ef0f17-9a6b-44df-a944-0a6c8f39a471`
- **source:** onboarding
- **slug:** `agrirelais-la-bolla-bairo`
- **città:** Bairo
- **indirizzo:** Via Circonvallazione, 11, 10011 Agliè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrirelais-la-bolla-bairo
- **sito:** http://agrirelaislabolla.com/
- **Google Maps:** https://maps.google.com/?cid=16374218894738331798&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrirelais-la-bolla-bairo.it.html

### 11. B&B Il Casale di Agliè
- **id:** `7558bd70-70ca-4698-b0b0-86c656410583`
- **source:** onboarding
- **slug:** `b-b-il-casale-di-aglie-bairo`
- **città:** Bairo
- **indirizzo:** Via Principe Amedeo, 40, 10011 Agliè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-casale-di-aglie-bairo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=185483123975908237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-casale-di-aglie-bairo.it.html

### 12. B&B La Cascina
- **id:** `162e57c3-10b4-48d6-8ebb-036340ebcb2f`
- **source:** onboarding
- **slug:** `b-b-la-cascina-bairo`
- **città:** Bairo
- **indirizzo:** Vicolo Campodoneo, 9, 10011 Agliè TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cascina-bairo
- **sito:** http://lacascinadiaglie.com/
- **Google Maps:** https://maps.google.com/?cid=2583293335658223336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cascina-bairo.it.html

### 13. Mulino di Bairo
- **id:** `5a003416-96c3-4064-8b77-f7f8c3950178`
- **source:** onboarding
- **slug:** `mulino-di-bairo-bairo`
- **città:** Bairo
- **indirizzo:** Via Molino, 6, 10010 Bairo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mulino-di-bairo-bairo
- **sito:** http://mulinodibairo.it/
- **Google Maps:** https://maps.google.com/?cid=8515409694620423443&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mulino-di-bairo-bairo.it.html

### 14. OstellOrto
- **id:** `b717b543-7467-46ee-be37-c64bf705eb2f`
- **source:** onboarding
- **slug:** `ostellorto-bairo`
- **città:** Bairo
- **indirizzo:** Via delle Scuole, 37, 10010 Silva TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostellorto-bairo
- **sito:** http://www.ostellorto.com/
- **Google Maps:** https://maps.google.com/?cid=4083785636713469258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostellorto-bairo.it.html

### 15. Agriturismo di Sordiglio
- **id:** `3ef8c229-401a-4703-91c4-f6eb7d8f2ee0`
- **source:** onboarding
- **slug:** `agriturismo-di-sordiglio-baiso`
- **città:** Baiso
- **indirizzo:** Via Paullo Sordiglio, 26, 42034 Sordiglio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-di-sordiglio-baiso
- **sito:** http://www.agriturismodisordiglio.com/
- **Google Maps:** https://maps.google.com/?cid=9907213247832287503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-di-sordiglio-baiso.it.html

### 16. Agriturismo La Borgaccia
- **id:** `0f019ea4-d22f-4db6-a7f9-53050abf0889`
- **source:** onboarding
- **slug:** `agriturismo-la-borgaccia-baiso`
- **città:** Baiso
- **indirizzo:** Via, Baiso RE IT, 42031 Ca' D'orio RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-borgaccia-baiso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16377070658313647869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-borgaccia-baiso.it.html

### 17. Bed and Breakfast CASTELLO SAN ROMANO
- **id:** `791a0388-1ab8-4810-8c84-8739e5694222`
- **source:** onboarding
- **slug:** `bed-and-breakfast-castello-san-romano-baiso`
- **città:** Baiso
- **indirizzo:** Via Castello di S. Romano, 42031 Baiso RE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-castello-san-romano-baiso
- **sito:** http://www.castellodisanromano.it/
- **Google Maps:** https://maps.google.com/?cid=9752856848678002692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-castello-san-romano-baiso.it.html

### 18. B&B Le Camelie del Bosco
- **id:** `da8f2838-2929-44c8-a79b-267f0e09f164`
- **source:** onboarding
- **slug:** `b-b-le-camelie-del-bosco-bajardo`
- **città:** Bajardo
- **indirizzo:** Reg. Gian Lui, 2A, 18031 Bajardo IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-camelie-del-bosco-bajardo
- **sito:** http://www.cameliedelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=4236134518392289147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-camelie-del-bosco-bajardo.it.html

### 19. Agriturismo Cascina Ponchietta
- **id:** `0e99a319-5d91-4100-a7ca-d92c279744b0`
- **source:** onboarding
- **slug:** `agriturismo-cascina-ponchietta-balangero`
- **città:** Balangero
- **indirizzo:** Casali Ponchietta, Frazione S. Vito, 17, 12046 Montà CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-ponchietta-balangero
- **sito:** https://www.ponchietta.com/
- **Google Maps:** https://maps.google.com/?cid=17974938843318975470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-ponchietta-balangero.it.html

### 20. Hotel Corona Grossa
- **id:** `ae3ca402-642b-43ae-b981-84fe153f26b1`
- **source:** onboarding
- **slug:** `hotel-corona-grossa-balangero`
- **città:** Balangero
- **indirizzo:** Stradale Lanzo, 2, 10070 Balangero TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-corona-grossa-balangero
- **sito:** http://www.hotelcoronagrossa.it/
- **Google Maps:** https://maps.google.com/?cid=17232732798179392870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-corona-grossa-balangero.it.html

### 21. CASCINA BAMBI
- **id:** `b45d2e39-ccc9-4683-8a6e-5e9e35173f9e`
- **source:** onboarding
- **slug:** `cascina-bambi-baldichieri-d-asti`
- **città:** Baldichieri d'Asti
- **indirizzo:** Via Castellero, 34, 14011 Baldichieri d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-bambi-baldichieri-d-asti
- **sito:** http://cascinabambi.asti.it/
- **Google Maps:** https://maps.google.com/?cid=3895725118250724173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-bambi-baldichieri-d-asti.it.html

### 22. Cascina Lanè
- **id:** `eccdb513-9f87-488d-90fe-ee95701e74c4`
- **source:** onboarding
- **slug:** `cascina-lane-baldichieri-d-asti`
- **città:** Baldichieri d'Asti
- **indirizzo:** Via Nazionale, 120, 14011 Baldichieri d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-lane-baldichieri-d-asti
- **sito:** http://www.cascinalane.com/
- **Google Maps:** https://maps.google.com/?cid=14542981746821404370&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-lane-baldichieri-d-asti.it.html

### 23. Madama Vigna
- **id:** `4a26b8d0-ff77-43b0-96d9-933554609d24`
- **source:** onboarding
- **slug:** `madama-vigna-baldichieri-d-asti`
- **città:** Baldichieri d'Asti
- **indirizzo:** Via Nazionale, 41, 14011 Baldichieri d'Asti AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/madama-vigna-baldichieri-d-asti
- **sito:** https://www.madamavigna.it/
- **Google Maps:** https://maps.google.com/?cid=10040266248424995195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/madama-vigna-baldichieri-d-asti.it.html

### 24. Albergo dell'Agenzia
- **id:** `10c62bab-8412-431d-8cc1-73348f1d3f3d`
- **source:** onboarding
- **slug:** `albergo-dell-agenzia-baldissero-d-alba`
- **città:** Baldissero d'Alba
- **indirizzo:** Via Fossano, 21, 12042 Pollenzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-dell-agenzia-baldissero-d-alba
- **sito:** http://www.albergoagenzia.it/
- **Google Maps:** https://maps.google.com/?cid=18362441932726062850&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-dell-agenzia-baldissero-d-alba.it.html

### 25. Casa a Pollenzo
- **id:** `43244815-94df-4f63-8769-6a4130c041f5`
- **source:** onboarding
- **slug:** `casa-a-pollenzo-baldissero-d-alba`
- **città:** Baldissero d'Alba
- **indirizzo:** Strada Crociera Burdina, 5, 12060 Pollenzo CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-a-pollenzo-baldissero-d-alba
- **sito:** https://www.portalanghe.com/
- **Google Maps:** https://maps.google.com/?cid=9649747437584813944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-a-pollenzo-baldissero-d-alba.it.html

### 26. Hotel Albergo Borgo San Martino
- **id:** `c0567d3b-49e9-41ff-b1cf-3359fefbd6d2`
- **source:** onboarding
- **slug:** `hotel-albergo-borgo-san-martino-baldissero-d-alba`
- **città:** Baldissero d'Alba
- **indirizzo:** Str. Borgo S. Martino, 7, 12060 Macellai CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-albergo-borgo-san-martino-baldissero-d-alba
- **sito:** http://borgo-san-martino.com.es/
- **Google Maps:** https://maps.google.com/?cid=6666607193753620037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-albergo-borgo-san-martino-baldissero-d-alba.it.html

### 27. Parco Didattico Le Colline di Giuca C/O Agriturismo I Bageta
- **id:** `aef84b36-9845-450d-b201-380a8ff050c0`
- **source:** onboarding
- **slug:** `parco-didattico-le-colline-di-giuca-c-o-agrituri-baldissero-d-alba`
- **città:** Baldissero d'Alba
- **indirizzo:** Località Sigola, 36, 12040 Baldissero d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parco-didattico-le-colline-di-giuca-c-o-agrituri-baldissero-d-alba
- **sito:** http://www.lecollinedigiuca.com/
- **Google Maps:** https://maps.google.com/?cid=9907099481262845512&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parco-didattico-le-colline-di-giuca-c-o-agrituri-baldissero-d-alba.it.html

### 28. Agriturismo Ai Guiet
- **id:** `09a9ea9a-7ad8-4ebb-9c62-c54ecdbc6d97`
- **source:** onboarding
- **slug:** `agriturismo-ai-guiet-baldissero-torinese`
- **città:** Baldissero Torinese
- **indirizzo:** Via Superga, 48, 10020 Baldissero Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-guiet-baldissero-torinese
- **sito:** https://www.agriturismoaiguiet.it/
- **Google Maps:** https://maps.google.com/?cid=3486747581165836791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-guiet-baldissero-torinese.it.html

### 29. Alle porte del Monferrato
- **id:** `65a9c1c6-040d-4120-b746-d4c2f715cdf3`
- **source:** onboarding
- **slug:** `alle-porte-del-monferrato-baldissero-torinese`
- **città:** Baldissero Torinese
- **indirizzo:** Via Chieri, 40, 10020 Baldissero Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-porte-del-monferrato-baldissero-torinese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11399676621779586597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-porte-del-monferrato-baldissero-torinese.it.html

### 30. azienda agricola La Collina di Laura Bartolomeo
- **id:** `090ff462-9876-4511-9a15-61c6579bcf11`
- **source:** onboarding
- **slug:** `azienda-agricola-la-collina-di-laura-bartolomeo-baldissero-torinese`
- **città:** Baldissero Torinese
- **indirizzo:** Via Superga, 47/11, 10020 Baldissero Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-la-collina-di-laura-bartolomeo-baldissero-torinese
- **sito:** https://www.agricola-lacollina.com/
- **Google Maps:** https://maps.google.com/?cid=10144447098594605952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-la-collina-di-laura-bartolomeo-baldissero-torinese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

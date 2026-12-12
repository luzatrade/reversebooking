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

## Batch 568 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Ranieri Events and B&B
- **id:** `0ebc0568-ee5a-4dcb-b4e2-e4a8f48a5458`
- **source:** onboarding
- **slug:** `ranieri-events-and-b-b-san-martino-sulla-marrucina`
- **città:** San Martino sulla Marrucina
- **indirizzo:** Via Colle Crudele, 8, 66010 San Martino sulla Marrucina CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ranieri-events-and-b-b-san-martino-sulla-marrucina
- **sito:** https://www.ranieribb.it/
- **Google Maps:** https://maps.google.com/?cid=4442088580848859624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ranieri-events-and-b-b-san-martino-sulla-marrucina.it.html

### 2. B&B Il Ghiro
- **id:** `7e6def66-5256-4438-946c-60e6df5160a6`
- **source:** onboarding
- **slug:** `b-b-il-ghiro-san-martino-sulla-marrucina`
- **città:** San Martino Sulla Marrucina
- **indirizzo:** 66010 San Martino Sulla Marrucina CH, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-ghiro-san-martino-sulla-marrucina
- **sito:** https://bilghiro.hoteld.top/
- **Google Maps:** https://maps.google.com/?cid=14427756852367998842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-ghiro-san-martino-sulla-marrucina.it.html

### 3. Agriturismo "Le Due Cascine"
- **id:** `02d3c08d-5432-4a78-acaa-76ce63113000`
- **source:** onboarding
- **slug:** `agriturismo-le-due-cascine-bergamasco`
- **città:** San Marzano Oliveto
- **indirizzo:** Regione Mariano, 14053 San Marzano Oliveto AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-due-cascine-bergamasco
- **sito:** http://www.leduecascine.com/
- **Google Maps:** https://maps.google.com/?cid=16357504833555148532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-due-cascine-bergamasco.it.html

### 4. Le Canoniche nel Matese
- **id:** `476125d4-490f-4e02-b68d-e20463a4b179`
- **source:** onboarding
- **slug:** `le-canoniche-nel-matese-cantalupo-nel-sannio`
- **città:** San Massimo
- **indirizzo:** Località Canonica s.n, 86027 San Massimo CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-canoniche-nel-matese-cantalupo-nel-sannio
- **sito:** https://www.lecanonichenelmatese.it/
- **Google Maps:** https://maps.google.com/?cid=11290182241838919182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-canoniche-nel-matese-cantalupo-nel-sannio.it.html

### 5. VELUM HOUSE B&B
- **id:** `820c649e-ae08-41d9-b19d-22506bb7e559`
- **source:** onboarding
- **slug:** `velum-house-b-b-cantalupo-nel-sannio`
- **città:** San Massimo
- **indirizzo:** Via Grondari, snc, 86027 San Massimo CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/velum-house-b-b-cantalupo-nel-sannio
- **sito:** https://www.velumhouse.com/
- **Google Maps:** https://maps.google.com/?cid=13303848740582136244&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/velum-house-b-b-cantalupo-nel-sannio.it.html

### 6. Hotel Flying
- **id:** `982d5bd8-8e0e-46a5-9fe5-322aaccff37d`
- **source:** onboarding
- **slug:** `hotel-flying-san-maurizio-canavese`
- **città:** San Maurizio Canavese
- **indirizzo:** Via Torino, 34, 10077 San Maurizio Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flying-san-maurizio-canavese
- **sito:** http://www.hotelflying.com/
- **Google Maps:** https://maps.google.com/?cid=11509611092434425192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flying-san-maurizio-canavese.it.html

### 7. La casa dei fiori
- **id:** `5434b2ff-73f3-4f6d-9f78-dd4da0a0318e`
- **source:** onboarding
- **slug:** `la-casa-dei-fiori-san-maurizio-canavese`
- **città:** San Maurizio Canavese
- **indirizzo:** Via dei Fiori, 17, 10077 San Maurizio Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-dei-fiori-san-maurizio-canavese
- **sito:** https://www.instagram.com/_lacasadeifiori_to?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==
- **Google Maps:** https://maps.google.com/?cid=10158967749493753628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-dei-fiori-san-maurizio-canavese.it.html

### 8. B&B Melizio
- **id:** `d43c4012-96e3-430a-b37b-b9e5194a655b`
- **source:** onboarding
- **slug:** `b-b-melizio-arola`
- **città:** San Maurizio d'Opaglio
- **indirizzo:** SP47, 10, 28017 San Maurizio d'Opaglio NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-melizio-arola
- **sito:** http://www.bbmelizio.it/
- **Google Maps:** https://maps.google.com/?cid=15690436725009060396&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-melizio-arola.it.html

### 9. Antico Borgo Buonanotte
- **id:** `b8a50be0-756b-4fd0-b4e8-9fa675df4bac`
- **source:** onboarding
- **slug:** `antico-borgo-buonanotte-san-mauro-castelverde`
- **città:** San Mauro Castelverde
- **indirizzo:** Contrada Buonanotte, 90010 San Mauro Castelverde PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antico-borgo-buonanotte-san-mauro-castelverde
- **sito:** http://www.anticoborgobuonanotte.it/
- **Google Maps:** https://maps.google.com/?cid=409108567840740000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antico-borgo-buonanotte-san-mauro-castelverde.it.html

### 10. Villa Tiberio
- **id:** `bdf0180d-77e2-4346-895f-7cb8b9997258`
- **source:** onboarding
- **slug:** `villa-tiberio-san-mauro-castelverde`
- **città:** San Mauro Castelverde
- **indirizzo:** contrada Tiberio, 90010 San Mauro Castelverde PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tiberio-san-mauro-castelverde
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8371797060892887749&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tiberio-san-mauro-castelverde.it.html

### 11. B&B Il Sussurro Della Collina
- **id:** `0d274a8b-ddd2-4603-bf64-ad7d97d428dc`
- **source:** onboarding
- **slug:** `b-b-il-sussurro-della-collina-san-mauro-torinese`
- **città:** San Mauro Torinese
- **indirizzo:** Via Lunga, 74, 10099 San Mauro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-sussurro-della-collina-san-mauro-torinese
- **sito:** http://www.ilsussurrodellacollina.it/
- **Google Maps:** https://maps.google.com/?cid=9953264410573060426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-sussurro-della-collina-san-mauro-torinese.it.html

### 12. Hotel Elite
- **id:** `066fba25-4386-433b-8bad-363ee525716c`
- **source:** onboarding
- **slug:** `hotel-elite-san-mauro-torinese`
- **città:** San Mauro Torinese
- **indirizzo:** Via Trento, 35, 10099 San Mauro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-elite-san-mauro-torinese
- **sito:** http://www.hotelelitepiscinadelsole.com/
- **Google Maps:** https://maps.google.com/?cid=2575249553109163498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-elite-san-mauro-torinese.it.html

### 13. Hotel Glis
- **id:** `df7d58fc-89a0-4746-9977-207714f02d65`
- **source:** onboarding
- **slug:** `hotel-glis-san-mauro-torinese`
- **città:** San Mauro Torinese
- **indirizzo:** Corso Lombardia, 42, 10099 San Mauro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-glis-san-mauro-torinese
- **sito:** http://www.hotelglis.it/
- **Google Maps:** https://maps.google.com/?cid=6506629176260675968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-glis-san-mauro-torinese.it.html

### 14. Hotel La Pace Sas
- **id:** `40c53e76-95c7-47fb-8701-531b48bd11be`
- **source:** onboarding
- **slug:** `hotel-la-pace-sas-san-mauro-torinese`
- **città:** San Mauro Torinese
- **indirizzo:** Via Roma, 36, 10099 San Mauro Torinese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-pace-sas-san-mauro-torinese
- **sito:** https://www.hotellapacetorino.com/
- **Google Maps:** https://maps.google.com/?cid=6986626985621362141&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-pace-sas-san-mauro-torinese.it.html

### 15. Hotel Garni La Vigna - Adult Friendly
- **id:** `2d966cdd-072d-49c1-bd3a-031723ffc63e`
- **source:** onboarding
- **slug:** `hotel-garni-la-vigna-adult-friendly-san-michele-all-adige`
- **città:** San Michele all'Adige
- **indirizzo:** Via G. Postal, 49a, 38098 San Michele all'Adige TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-la-vigna-adult-friendly-san-michele-all-adige
- **sito:** http://www.garnilavigna.it/
- **Google Maps:** https://maps.google.com/?cid=8829446625298992857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-la-vigna-adult-friendly-san-michele-all-adige.it.html

### 16. Hotel-Motel70
- **id:** `291bb7ab-7482-48fa-8764-bfd78a5743fb`
- **source:** onboarding
- **slug:** `hotel-motel70-acquanegra-cremonese`
- **città:** San Nazzaro
- **indirizzo:** Via Granelli, 75, 29010 San Nazzaro PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-motel70-acquanegra-cremonese
- **sito:** http://www.motel70.it/
- **Google Maps:** https://maps.google.com/?cid=9792783875537018147&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-motel70-acquanegra-cremonese.it.html

### 17. b&b Castello Michelina
- **id:** `60fa5b2c-38fd-4191-8192-c38214aed701`
- **source:** onboarding
- **slug:** `b-b-castello-michelina-san-nicola-dell-alto`
- **città:** San Nicola dell'Alto
- **indirizzo:** Via Ciuxa, 2, 88817 San Nicola dell'Alto KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castello-michelina-san-nicola-dell-alto
- **sito:** http://www.castellomichelina.it/
- **Google Maps:** https://maps.google.com/?cid=5278307902517628800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castello-michelina-san-nicola-dell-alto.it.html

### 18. Blu Hotel
- **id:** `015c2770-eea1-4870-b138-caf7dfbf0b06`
- **source:** onboarding
- **slug:** `blu-hotel-altavilla-irpina`
- **città:** San Nicola Manfredi
- **indirizzo:** Contrada Iannassi, 82010 San Nicola Manfredi BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/blu-hotel-altavilla-irpina
- **sito:** https://www.bluhotelbenevento.it/
- **Google Maps:** https://maps.google.com/?cid=15993108967015095441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/blu-hotel-altavilla-irpina.it.html

### 19. Hotel Weinberg
- **id:** `a6c54a35-ad63-42c2-b55e-571a3e5c5890`
- **source:** onboarding
- **slug:** `hotel-weinberg-appiano-sulla-strada-del-vino-ep`
- **città:** San Paolo
- **indirizzo:** Via Luziafeld, 3, 39050 San Paolo BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-weinberg-appiano-sulla-strada-del-vino-ep
- **sito:** http://www.hotelweinberg.eu/
- **Google Maps:** https://maps.google.com/?cid=5438271938690068021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-weinberg-appiano-sulla-strada-del-vino-ep.it.html

### 20. OneMhotel
- **id:** `fa264b29-5837-4a50-a134-86376e27ad67`
- **source:** onboarding
- **slug:** `onemhotel-san-paolo`
- **città:** San Paolo
- **indirizzo:** Via Donatori di Sangue, 13, 25020 San Paolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/onemhotel-san-paolo
- **sito:** http://www.onemhotel.it/
- **Google Maps:** https://maps.google.com/?cid=10626544103897039307&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/onemhotel-san-paolo.it.html

### 21. Ghe Kale' Resort
- **id:** `9fe52000-dae4-43bc-b846-5afba1009bf7`
- **source:** onboarding
- **slug:** `ghe-kale-resort-avella`
- **città:** San Paolo Bel Sito
- **indirizzo:** Via Tommaso Vitale, 35, 80030 San Paolo Bel Sito NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ghe-kale-resort-avella
- **sito:** http://www.ghekale.it/
- **Google Maps:** https://maps.google.com/?cid=7138629238183555925&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ghe-kale-resort-avella.it.html

### 22. Agriturismo Cà del Manét
- **id:** `ba53768e-eedd-492b-b821-dc16c3dad081`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-manet-san-paolo-d-argon`
- **città:** San Paolo d'Argon
- **indirizzo:** Via dei Roncati, 13, 24060 San Paolo d'Argon BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-manet-san-paolo-d-argon
- **sito:** http://www.cadelmanet.it/
- **Google Maps:** https://maps.google.com/?cid=17981777919594782896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-manet-san-paolo-d-argon.it.html

### 23. B&B HOTEL Bergamo Executive
- **id:** `1c1b6cc8-112a-4966-a399-731b32268d06`
- **source:** onboarding
- **slug:** `b-b-hotel-bergamo-executive-san-paolo-d-argon`
- **città:** San Paolo d'Argon
- **indirizzo:** Via Nazionale, 67, 24060 San Paolo d'Argon BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-bergamo-executive-san-paolo-d-argon
- **sito:** https://www.hotel-bb.com/it/hotel/bergamo-executive
- **Google Maps:** https://maps.google.com/?cid=14438205633346788993&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-bergamo-executive-san-paolo-d-argon.it.html

### 24. Residenza Prometti
- **id:** `13375b44-167f-4fd6-afd0-1f994d0cfd94`
- **source:** onboarding
- **slug:** `residenza-prometti-san-paolo-d-argon`
- **città:** San Paolo d'Argon
- **indirizzo:** Via Bergamo, 4, 24060 San Paolo d'Argon BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-prometti-san-paolo-d-argon
- **sito:** http://www.residenzaprometti.it/
- **Google Maps:** https://maps.google.com/?cid=13412572815765981530&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-prometti-san-paolo-d-argon.it.html

### 25. Albergo Centrale - Hotel e Ristorante
- **id:** `a597fb21-d671-4bb6-9449-c70960efdb2a`
- **source:** onboarding
- **slug:** `albergo-centrale-hotel-e-ristorante-san-pellegrino-terme`
- **città:** San Pellegrino Terme
- **indirizzo:** Viale Papa Giovanni XXIII, 63, 24016 San Pellegrino Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-centrale-hotel-e-ristorante-san-pellegrino-terme
- **sito:** http://www.albergo-centrale.it/
- **Google Maps:** https://maps.google.com/?cid=9777268017008126888&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-centrale-hotel-e-ristorante-san-pellegrino-terme.it.html

### 26. B&B San Francesco Class
- **id:** `ab7b5cc1-66db-4251-8f97-b2abda1cf36f`
- **source:** onboarding
- **slug:** `b-b-san-francesco-class-san-pellegrino-terme`
- **città:** San Pellegrino Terme
- **indirizzo:** Via Monte Zucco, 1, 24016 San Pellegrino Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-francesco-class-san-pellegrino-terme
- **sito:** http://www.bebsanfrancescoclass.it/
- **Google Maps:** https://maps.google.com/?cid=12827880196128496128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-francesco-class-san-pellegrino-terme.it.html

### 27. Hotel Avogadro
- **id:** `889ed335-b956-422e-9f2a-eac4811ae43b`
- **source:** onboarding
- **slug:** `hotel-avogadro-san-pellegrino-terme`
- **città:** San Pellegrino Terme
- **indirizzo:** Via S. Carlo, 40, 24016 San Pellegrino Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-avogadro-san-pellegrino-terme
- **sito:** http://www.hotelavogadro.it/
- **Google Maps:** https://maps.google.com/?cid=16820042209478380161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-avogadro-san-pellegrino-terme.it.html

### 28. Hotel Ristorante Riposo
- **id:** `8a5b34e2-5e42-4150-8712-b9508e5195fe`
- **source:** onboarding
- **slug:** `hotel-ristorante-riposo-san-pellegrino-terme`
- **città:** San Pellegrino Terme
- **indirizzo:** Via de Medici, 101, 24016 San Pellegrino Terme BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-riposo-san-pellegrino-terme
- **sito:** http://www.albergoriposo.it/
- **Google Maps:** https://maps.google.com/?cid=14455921727521167889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-riposo-san-pellegrino-terme.it.html

### 29. B&B Le Poiane
- **id:** `b905eaa5-3d04-4f45-a807-1ae7433db351`
- **source:** onboarding
- **slug:** `b-b-le-poiane-san-piero-patti`
- **città:** San Piero Patti
- **indirizzo:** Contrada Manganello, 2, 98068 San Piero Patti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-poiane-san-piero-patti
- **sito:** http://www.lepoianebb.com/
- **Google Maps:** https://maps.google.com/?cid=2899622871967056545&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-poiane-san-piero-patti.it.html

### 30. Ristorante Castagneto
- **id:** `fdaf84d7-bb3f-4ef7-872a-f130b4baa714`
- **source:** onboarding
- **slug:** `ristorante-castagneto-san-pietro-apostolo`
- **città:** San Pietro Apostolo
- **indirizzo:** Contrada Pasqualazzo, 11, 88040 San Pietro Apostolo CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-castagneto-san-pietro-apostolo
- **sito:** https://ristorante-castagneto.viaggiareconstile.top/
- **Google Maps:** https://maps.google.com/?cid=3913174288291011449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-castagneto-san-pietro-apostolo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

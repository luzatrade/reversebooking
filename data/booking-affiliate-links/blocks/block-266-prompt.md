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

## Batch 266 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Villa Nettuno
- **id:** `cf0c9657-dc33-47a9-a9b4-f08a4c5b6704`
- **source:** onboarding
- **slug:** `hotel-villa-nettuno-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Viale degli Etruschi, 652, 57034 Marina di Campo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-nettuno-campo-nell-elba
- **sito:** http://www.villanettuno.it/
- **Google Maps:** https://maps.google.com/?cid=17291242366845644435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-nettuno-campo-nell-elba.it.html

### 2. Locanda Dell'Amicizia Di Pierulivo Enrica & C. S.A.S.
- **id:** `2570787a-dceb-4c6c-be22-de8455be3eeb`
- **source:** onboarding
- **slug:** `locanda-dell-amicizia-di-pierulivo-enrica-c-s-a-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** 57034 Vallebuia LI, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dell-amicizia-di-pierulivo-enrica-c-s-a-campo-nell-elba
- **sito:** https://locandadellamicizia.com/
- **Google Maps:** https://maps.google.com/?cid=11193760577270631636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dell-amicizia-di-pierulivo-enrica-c-s-a-campo-nell-elba.it.html

### 3. PFA Hotel Ginevra - Isola d'Elba
- **id:** `65de9f9c-411b-4975-83f6-b614d3831881`
- **source:** onboarding
- **slug:** `pfa-hotel-ginevra-isola-d-elba-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via A. de Gasperi, 63, 57038 Cavo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pfa-hotel-ginevra-isola-d-elba-campo-nell-elba
- **sito:** http://www.albergoginevra.it/
- **Google Maps:** https://maps.google.com/?cid=10120521626694999809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pfa-hotel-ginevra-isola-d-elba-campo-nell-elba.it.html

### 4. Piccolo Hotel Versilia
- **id:** `4b794f17-222e-461a-8629-88d3222a8dbb`
- **source:** onboarding
- **slug:** `piccolo-hotel-versilia-campo-nell-elba`
- **città:** Campo nell'Elba
- **indirizzo:** Via dell'Acquedotto, 1580, 57034 Marina di Campo LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccolo-hotel-versilia-campo-nell-elba
- **sito:** http://www.piccolohotelversilia.it/
- **Google Maps:** https://maps.google.com/?cid=13894350812467049599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccolo-hotel-versilia-campo-nell-elba.it.html

### 5. Agriturismo Sartor San Giorgio in Bosco
- **id:** `b9366ea3-167b-4d28-863b-b11b17c07783`
- **source:** onboarding
- **slug:** `agriturismo-sartor-san-giorgio-in-bosco-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** Via Calandrine, 2320, 35010 San Giorgio in Bosco PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sartor-san-giorgio-in-bosco-campo-san-martino
- **sito:** https://sartor-san-giorgio-bosco.migliorhotel.top/
- **Google Maps:** https://maps.google.com/?cid=3939105166181662373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sartor-san-giorgio-in-bosco-campo-san-martino.it.html

### 6. B&B Bagni di sole
- **id:** `6e8b9728-3743-4863-87d7-3c2bb6bd4e62`
- **source:** onboarding
- **slug:** `b-b-bagni-di-sole-camisano-vicentino`
- **città:** Campo San Martino
- **indirizzo:** Via Moia, 1, 35010 Campo San Martino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bagni-di-sole-camisano-vicentino
- **sito:** http://www.bbbagnidisole.it/
- **Google Maps:** https://maps.google.com/?cid=13073267224521514190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bagni-di-sole-camisano-vicentino.it.html

### 7. B&B Maison Parco del Brenta Curtarolo
- **id:** `3499d87c-3be9-4bec-ba30-7902b61d8907`
- **source:** onboarding
- **slug:** `b-b-maison-parco-del-brenta-curtarolo-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** di Curtarolo, Via Monte Pasubio, 41, 35010 Pieve PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-parco-del-brenta-curtarolo-campo-san-martino
- **sito:** https://maisonparcodelbrenta.it/
- **Google Maps:** https://maps.google.com/?cid=958918508462409973&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-parco-del-brenta-curtarolo-campo-san-martino.it.html

### 8. Hotel Alle Scuole
- **id:** `38350d67-d724-4098-ad25-6b8f9fb22de8`
- **source:** onboarding
- **slug:** `hotel-alle-scuole-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** Via Garavello Don Ernesto, 2, 35010 Santa Maria di Non PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alle-scuole-campo-san-martino
- **sito:** http://www.hotelallescuole.it/
- **Google Maps:** https://maps.google.com/?cid=13744320099890025611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alle-scuole-campo-san-martino.it.html

### 9. Hotel Bracco
- **id:** `e67a7d8c-d519-49c0-9c6a-2af047e5c66e`
- **source:** onboarding
- **slug:** `hotel-bracco-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** Via Loreggiola, 115, 35010 Loreggiola PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bracco-campo-san-martino
- **sito:** http://www.hotelbracco.it/
- **Google Maps:** https://maps.google.com/?cid=3125705103321497592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bracco-campo-san-martino.it.html

### 10. La Penisola Agriturismo
- **id:** `94240c0f-bf29-4fe3-b4a2-456d4c13a5c0`
- **source:** onboarding
- **slug:** `la-penisola-agriturismo-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** Via Kennedy, 19, 35010 Campo San Martino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-penisola-agriturismo-campo-san-martino
- **sito:** http://www.agriturismolapenisola.it/
- **Google Maps:** https://maps.google.com/?cid=4367307837564712274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-penisola-agriturismo-campo-san-martino.it.html

### 11. Little House
- **id:** `25a4990c-e385-4a95-97e8-8fa11f5fa528`
- **source:** onboarding
- **slug:** `little-house-camisano-vicentino`
- **città:** Campo San Martino
- **indirizzo:** Piazza G.Marconi, 29, 35010 Campo San Martino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/little-house-camisano-vicentino
- **sito:** https://recommendedbyjiri.com/little-house-campo-san-martino-italy
- **Google Maps:** https://maps.google.com/?cid=15810368141984507184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/little-house-camisano-vicentino.it.html

### 12. Tenuta Le Risare
- **id:** `d08ad173-fbb0-4652-91cb-ae255e4c4e13`
- **source:** onboarding
- **slug:** `tenuta-le-risare-campo-san-martino`
- **città:** Campo San Martino
- **indirizzo:** Via Stradone, 2, 35010 Campo San Martino PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-le-risare-campo-san-martino
- **sito:** http://www.lerisare.it/
- **Google Maps:** https://maps.google.com/?cid=7839098668303159752&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-le-risare-campo-san-martino.it.html

### 13. AhriaPura Apartments
- **id:** `d24e3c85-3da5-42c2-bfe4-7b6063070e25`
- **source:** onboarding
- **slug:** `ahriapura-apartments-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Michelreiserweg, 5, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ahriapura-apartments-campo-tures-sand-in-taufers
- **sito:** https://www.ahria-apartments.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=7915757197846634380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ahriapura-apartments-campo-tures-sand-in-taufers.it.html

### 14. Albergo Trojer
- **id:** `4130bebd-ae6a-425a-ab88-d0efa30635a3`
- **source:** onboarding
- **slug:** `albergo-trojer-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via S. Maurizio, 9, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trojer-campo-tures-sand-in-taufers
- **sito:** http://www.garni-trojer.com/
- **Google Maps:** https://maps.google.com/?cid=3483562199893121533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trojer-campo-tures-sand-in-taufers.it.html

### 15. Alphotel Stocker
- **id:** `772779dc-528a-4a1d-bfd1-96eb0eef8184`
- **source:** onboarding
- **slug:** `alphotel-stocker-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Wiesenhof, 41, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alphotel-stocker-campo-tures-sand-in-taufers
- **sito:** https://www.hotelstocker.com/
- **Google Maps:** https://maps.google.com/?cid=11567778763147414851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alphotel-stocker-campo-tures-sand-in-taufers.it.html

### 16. Apparthotel Central
- **id:** `62bfd467-be1e-44c5-80cb-87624af02770`
- **source:** onboarding
- **slug:** `apparthotel-central-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Josef Jungmann Straße, 1, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/apparthotel-central-campo-tures-sand-in-taufers
- **sito:** http://www.apparthotel-central.com/
- **Google Maps:** https://maps.google.com/?cid=3990560756028495742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/apparthotel-central-campo-tures-sand-in-taufers.it.html

### 17. B&B Hotel Heini
- **id:** `c82e1f3c-9c09-4f36-926c-a367b7c8d5fc`
- **source:** onboarding
- **slug:** `b-b-hotel-heini-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Vicolo Bayer, 16, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-hotel-heini-campo-tures-sand-in-taufers
- **sito:** http://www.hotel-heini.com/
- **Google Maps:** https://maps.google.com/?cid=9204079936229522665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-hotel-heini-campo-tures-sand-in-taufers.it.html

### 18. Bergheimat By Alfred
- **id:** `fd9bdc49-955a-49f6-b306-a00deabc4bac`
- **source:** onboarding
- **slug:** `bergheimat-by-alfred-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Obergasse, 21, 39032 Acereto BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bergheimat-by-alfred-campo-tures-sand-in-taufers
- **sito:** https://www.byalfred.net/de
- **Google Maps:** https://maps.google.com/?cid=8468719142341227676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bergheimat-by-alfred-campo-tures-sand-in-taufers.it.html

### 19. Feldmilla Design Hotel - Wellness & SPA
- **id:** `a8cf3694-57cc-417b-b33d-d6186316341b`
- **source:** onboarding
- **slug:** `feldmilla-design-hotel-wellness-spa-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via al Castello, 9, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/feldmilla-design-hotel-wellness-spa-campo-tures-sand-in-taufers
- **sito:** https://www.feldmilla.com/
- **Google Maps:** https://maps.google.com/?cid=7115127029581193862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/feldmilla-design-hotel-wellness-spa-campo-tures-sand-in-taufers.it.html

### 20. Garberhof
- **id:** `4a66b980-3fbb-47ce-987e-92dfa6eb2dc5`
- **source:** onboarding
- **slug:** `garberhof-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Winkel, 60, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garberhof-campo-tures-sand-in-taufers
- **sito:** http://garberhof-stocker.it/
- **Google Maps:** https://maps.google.com/?cid=7962918834322838041&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garberhof-campo-tures-sand-in-taufers.it.html

### 21. Garni Bergfried
- **id:** `91d1c053-ed1a-41a2-afde-a9d39c4945e5`
- **source:** onboarding
- **slug:** `garni-bergfried-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Vicolo Bayer, 32, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-bergfried-campo-tures-sand-in-taufers
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17735165371234271651&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-bergfried-campo-tures-sand-in-taufers.it.html

### 22. Garni Zimmerhofer
- **id:** `b2c6b07c-9fba-4352-b78b-e38b03c53bd5`
- **source:** onboarding
- **slug:** `garni-zimmerhofer-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Dottor Daimer, 56, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-zimmerhofer-campo-tures-sand-in-taufers
- **sito:** https://www.garni-zimmerhofer.it/
- **Google Maps:** https://maps.google.com/?cid=644691290638009732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-zimmerhofer-campo-tures-sand-in-taufers.it.html

### 23. Hotel Alte Mühle
- **id:** `343a9e99-59e6-4d18-9729-d43906103447`
- **source:** onboarding
- **slug:** `hotel-alte-muhle-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via S. Maurizio, 1/2, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alte-muhle-campo-tures-sand-in-taufers
- **sito:** https://www.alte-muehle.it/
- **Google Maps:** https://maps.google.com/?cid=16646563171560007890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alte-muhle-campo-tures-sand-in-taufers.it.html

### 24. Hotel Drumlerhof
- **id:** `0c79f348-3286-4e1b-9fe3-d73eb219d821`
- **source:** onboarding
- **slug:** `hotel-drumlerhof-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** via del municipio, 6, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-drumlerhof-campo-tures-sand-in-taufers
- **sito:** http://www.drumlerhof.com/
- **Google Maps:** https://maps.google.com/?cid=16557265826457207139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-drumlerhof-campo-tures-sand-in-taufers.it.html

### 25. Hotel Hellweger
- **id:** `5da76d66-872f-4ce0-b81c-cc3e2a5f74a9`
- **source:** onboarding
- **slug:** `hotel-hellweger-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Hugo Von Taufers, 22, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-hellweger-campo-tures-sand-in-taufers
- **sito:** http://www.hotelhellweger.it/
- **Google Maps:** https://maps.google.com/?cid=16260507093453460964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-hellweger-campo-tures-sand-in-taufers.it.html

### 26. Hotel Mirabell
- **id:** `940f0a8e-b52d-4844-b532-989df3b3a80e`
- **source:** onboarding
- **slug:** `hotel-mirabell-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Hugo Von Taufers, 44, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mirabell-campo-tures-sand-in-taufers
- **sito:** http://www.hotel-mirabell.com/
- **Google Maps:** https://maps.google.com/?cid=13285218945863984894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mirabell-campo-tures-sand-in-taufers.it.html

### 27. Hotel Residence Alpinum
- **id:** `6560bf51-9017-460e-8107-2b809718c0d7`
- **source:** onboarding
- **slug:** `hotel-residence-alpinum-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Josef Jungmann Straße, 12, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-alpinum-campo-tures-sand-in-taufers
- **sito:** http://www.alpinum.com/
- **Google Maps:** https://maps.google.com/?cid=15056906810631813879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-alpinum-campo-tures-sand-in-taufers.it.html

### 28. Hotel Restaurant Spangla
- **id:** `d668fc75-db6b-4ee3-8f86-41248262c08f`
- **source:** onboarding
- **slug:** `hotel-restaurant-spangla-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Aurina, Ahrntalerstrasse, 23, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-spangla-campo-tures-sand-in-taufers
- **sito:** https://www.spangla.it/?utm_source=GoogleMyBusiness&utm_medium=KlickWebsite&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=2246945398008195600&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-spangla-campo-tures-sand-in-taufers.it.html

### 29. Hotel Stifter
- **id:** `4706b7e6-e7e3-4c04-8b1c-dd352ac84de2`
- **source:** onboarding
- **slug:** `hotel-stifter-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Valle Aurina, 16, 39030 Lutago BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stifter-campo-tures-sand-in-taufers
- **sito:** http://www.stifter.net/
- **Google Maps:** https://maps.google.com/?cid=2868007927140596756&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stifter-campo-tures-sand-in-taufers.it.html

### 30. Residence Margareth
- **id:** `4f965dc9-75f4-4bc6-8fc5-bf47fb9d3c5b`
- **source:** onboarding
- **slug:** `residence-margareth-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Josef Jungmann Straße, 4, 39032 Campo Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-margareth-campo-tures-sand-in-taufers
- **sito:** http://www.residence-margareth.com/
- **Google Maps:** https://maps.google.com/?cid=6934462055855581479&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-margareth-campo-tures-sand-in-taufers.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

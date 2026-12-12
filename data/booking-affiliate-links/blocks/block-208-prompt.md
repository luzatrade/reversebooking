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

## Batch 208 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Giardini
- **id:** `198cc8c0-8128-46a0-91bc-de71ad6b1620`
- **source:** onboarding
- **slug:** `hotel-giardini-bra`
- **città:** Bra
- **indirizzo:** P.za XX Settembre, 28, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giardini-bra
- **sito:** https://www.nuovohotelgiardini.it/
- **Google Maps:** https://maps.google.com/?cid=7409421187761833271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giardini-bra.it.html

### 2. Hotel The Marin's
- **id:** `0675547c-4ed4-448e-aeee-81f78cbf6c59`
- **source:** onboarding
- **slug:** `hotel-the-marin-s-bra`
- **città:** Bra
- **indirizzo:** Via Cuneo, 125/A, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-the-marin-s-bra
- **sito:** https://www.themarinshotel.com/
- **Google Maps:** https://maps.google.com/?cid=3422878319925145150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-the-marin-s-bra.it.html

### 3. Il Cortile
- **id:** `787ce1c0-9722-4a2d-bac7-47800d9fcb2d`
- **source:** onboarding
- **slug:** `il-cortile-bra`
- **città:** Bra
- **indirizzo:** Via G. B. Gandino, 1B, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-bra
- **sito:** https://ilcortile-bra.it/
- **Google Maps:** https://maps.google.com/?cid=12463156659418094237&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-bra.it.html

### 4. L'Ombra della Collina Bra
- **id:** `6f5e1778-2a61-45d1-a2ea-bd42bd5795ca`
- **source:** onboarding
- **slug:** `l-ombra-della-collina-bra-bra`
- **città:** Bra
- **indirizzo:** Via Mendicità Istruita, 47, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ombra-della-collina-bra-bra
- **sito:** http://www.lombradellacollina.it/
- **Google Maps:** https://maps.google.com/?cid=127033425932396616&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ombra-della-collina-bra-bra.it.html

### 5. La Buschera
- **id:** `c18fb5ca-4676-40f1-b65f-1ab318d3e5c8`
- **source:** onboarding
- **slug:** `la-buschera-bra`
- **città:** Bra
- **indirizzo:** Piazza Carlo Alberto, 19, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-buschera-bra
- **sito:** http://www.la-buschera-bra.com/
- **Google Maps:** https://maps.google.com/?cid=7898602573870757613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-buschera-bra.it.html

### 6. Phi Hotel Cavalieri
- **id:** `548fad55-b13d-4fa5-8c00-4b6299d8fee2`
- **source:** onboarding
- **slug:** `phi-hotel-cavalieri-bra`
- **città:** Bra
- **indirizzo:** Piazza Giovanni Arpino, 37, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/phi-hotel-cavalieri-bra
- **sito:** https://www.phihotelcavalieri.com/
- **Google Maps:** https://maps.google.com/?cid=13531638888175781582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/phi-hotel-cavalieri-bra.it.html

### 7. Porte ad Arco
- **id:** `e8e1e9e2-5bb0-4c1c-b5e4-d40e01eeeb69`
- **source:** onboarding
- **slug:** `porte-ad-arco-bra`
- **città:** Bra
- **indirizzo:** Piazza Caduti per la Libertà, 29, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porte-ad-arco-bra
- **sito:** https://petrrecommends.eu/porte-ad-arco-italy
- **Google Maps:** https://maps.google.com/?cid=9746270221907613681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porte-ad-arco-bra.it.html

### 8. Ristorante Albergo Badellino
- **id:** `910d77f7-be2b-407c-abd1-c70c7379549a`
- **source:** onboarding
- **slug:** `ristorante-albergo-badellino-bra`
- **città:** Bra
- **indirizzo:** P.za XX Settembre, 4, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-badellino-bra
- **sito:** http://www.ristorantealbergobadellino.it/
- **Google Maps:** https://maps.google.com/?cid=336942437444395861&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-badellino-bra.it.html

### 9. Villa Adriana
- **id:** `b9b9b98e-df3b-46f6-9025-3a1da0871880`
- **source:** onboarding
- **slug:** `villa-adriana-bra`
- **città:** Bra
- **indirizzo:** Vicolo Fossaretto, 6, 12042 Bra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-adriana-bra
- **sito:** http://www.villaadrianabra.com/
- **Google Maps:** https://maps.google.com/?cid=7791657627282342227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-adriana-bra.it.html

### 10. B&B Casa Arcangeli
- **id:** `9bd42de4-bce3-4824-813f-a4e77df1476b`
- **source:** onboarding
- **slug:** `b-b-casa-arcangeli-bracca`
- **città:** Bracca
- **indirizzo:** Via Madasco, 4, 24010 Bracca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-arcangeli-bracca
- **sito:** https://bedbreakfastcasaarcangeli.eatbu.com/?lang=it#
- **Google Maps:** https://maps.google.com/?cid=18285256902179908048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-arcangeli-bracca.it.html

### 11. B&B La Dea
- **id:** `a83912f3-1b29-4c7e-bc43-a0659413eccc`
- **source:** onboarding
- **slug:** `b-b-la-dea-bracca`
- **città:** Bracca
- **indirizzo:** Via Sottoripa, 1, 24010 Bracca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-dea-bracca
- **sito:** https://la-dea.touritaliani.top/
- **Google Maps:** https://maps.google.com/?cid=17472338926370929865&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-dea-bracca.it.html

### 12. Casa Vecia
- **id:** `7ef49958-780f-407a-808c-b9f44151cf2c`
- **source:** onboarding
- **slug:** `casa-vecia-bracca`
- **città:** Bracca
- **indirizzo:** via madasco, 5, 24010 Bracca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vecia-bracca
- **sito:** https://francescastraveltips.com/casa-vecia-italy
- **Google Maps:** https://maps.google.com/?cid=15618454899119967312&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vecia-bracca.it.html

### 13. Monte Zucco Relax
- **id:** `d529b671-85ab-4555-b273-684f4aa17c6e`
- **source:** onboarding
- **slug:** `monte-zucco-relax-bracca`
- **città:** Bracca
- **indirizzo:** Via Monte Zucco, 11, 24016 Frasnito BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-zucco-relax-bracca
- **sito:** https://montezucco.altervista.org/index.html
- **Google Maps:** https://maps.google.com/?cid=16055152927160413642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-zucco-relax-bracca.it.html

### 14. Resort San Pellegrino Terme
- **id:** `04d9d2c2-2793-4682-a3a2-a5447bd033c7`
- **source:** onboarding
- **slug:** `resort-san-pellegrino-terme-bracca`
- **città:** Bracca
- **indirizzo:** Via Botta, 8, 24010 Bracca BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/resort-san-pellegrino-terme-bracca
- **sito:** http://www.resortsanpellegrinoterme.com/
- **Google Maps:** https://maps.google.com/?cid=770090323945385852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/resort-san-pellegrino-terme-bracca.it.html

### 15. Agriturismo Fontelupo
- **id:** `2ba0b968-f146-4e4a-9107-ee29ad788d03`
- **source:** onboarding
- **slug:** `agriturismo-fontelupo-canale-monterano`
- **città:** Bracciano
- **indirizzo:** Via della Selciatella, 8, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-fontelupo-canale-monterano
- **sito:** http://www.agriturismofontelupo.com/
- **Google Maps:** https://maps.google.com/?cid=16467195611835969448&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-fontelupo-canale-monterano.it.html

### 16. agriturismo LBStud di Riccioni G.
- **id:** `0498bf50-3586-4177-acf7-d1fce303c5c7`
- **source:** onboarding
- **slug:** `agriturismo-lbstud-di-riccioni-g-bracciano`
- **città:** Bracciano
- **indirizzo:** Via Baglione, 13, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-lbstud-di-riccioni-g-bracciano
- **sito:** http://www.agriturismolbstud.com/
- **Google Maps:** https://maps.google.com/?cid=8567467334932527155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-lbstud-di-riccioni-g-bracciano.it.html

### 17. Agriturismo Voltarina
- **id:** `e34a423f-52c7-49cb-a993-5dece44364bd`
- **source:** onboarding
- **slug:** `agriturismo-voltarina-canale-monterano`
- **città:** Bracciano
- **indirizzo:** Via del tostino, 2, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-voltarina-canale-monterano
- **sito:** http://www.voltarina.com/
- **Google Maps:** https://maps.google.com/?cid=4902768672798813859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-voltarina-canale-monterano.it.html

### 18. Albergo Della Posta
- **id:** `8059862e-9a67-452c-8e1e-6fd5bf8c48d9`
- **source:** onboarding
- **slug:** `albergo-della-posta-anguillara-sabazia`
- **città:** Bracciano
- **indirizzo:** Via Agostino Fausti, 29, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-della-posta-anguillara-sabazia
- **sito:** http://www.albergodellapostabracciano.it/
- **Google Maps:** https://maps.google.com/?cid=3903829097052443071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-della-posta-anguillara-sabazia.it.html

### 19. Albergo Ristorante Alfredo da Persichella dal 1960
- **id:** `efa49f19-1ba7-4092-b67e-78b284e1938c`
- **source:** onboarding
- **slug:** `albergo-ristorante-alfredo-da-persichella-dal-19-anguillara-sabazia`
- **città:** Bracciano
- **indirizzo:** Via della Sposetta Vecchia, 1, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alfredo-da-persichella-dal-19-anguillara-sabazia
- **sito:** http://www.alfredopersichella1960.it/
- **Google Maps:** https://maps.google.com/?cid=341790321492190744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alfredo-da-persichella-dal-19-anguillara-sabazia.it.html

### 20. Albergo Ristorante Villa Maria
- **id:** `de34c506-1e11-4fb8-ba2d-3b99ef762163`
- **source:** onboarding
- **slug:** `albergo-ristorante-villa-maria-anguillara-sabazia`
- **città:** Bracciano
- **indirizzo:** Via del Lago, 24, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-villa-maria-anguillara-sabazia
- **sito:** http://www.villamariadaenzo.it/
- **Google Maps:** https://maps.google.com/?cid=10619404735344555295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-villa-maria-anguillara-sabazia.it.html

### 21. Alloggio Turistico Isonzo - Bracciano (Roma)
- **id:** `6c1fa874-f979-402a-b6fa-019c8889a13a`
- **source:** onboarding
- **slug:** `alloggio-turistico-isonzo-bracciano-roma-bracciano`
- **città:** Bracciano
- **indirizzo:** Via Isonzo, 12, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-turistico-isonzo-bracciano-roma-bracciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4291773343318109757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-turistico-isonzo-bracciano-roma-bracciano.it.html

### 22. Alloggio Turistico Rizzuto
- **id:** `506426db-2bff-4fa2-b53b-3f103fca159c`
- **source:** onboarding
- **slug:** `alloggio-turistico-rizzuto-anguillara-sabazia`
- **città:** Bracciano
- **indirizzo:** Via del Pescino, 29, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alloggio-turistico-rizzuto-anguillara-sabazia
- **sito:** https://hotel-detail.eu/alloggio-turistico-rizzuto-centro-storico-italy
- **Google Maps:** https://maps.google.com/?cid=16981336499664507340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alloggio-turistico-rizzuto-anguillara-sabazia.it.html

### 23. AZZURRO CAMPING VILLAGE
- **id:** `3da8b725-75dc-41e2-b772-c5673bedadf6`
- **source:** onboarding
- **slug:** `azzurro-camping-village-anguillara-sabazia`
- **città:** Bracciano
- **indirizzo:** Via Settevene Palo I' tronco, Località Rosario, 16, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azzurro-camping-village-anguillara-sabazia
- **sito:** http://www.campingazzurro.it/
- **Google Maps:** https://maps.google.com/?cid=6722876629725574611&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azzurro-camping-village-anguillara-sabazia.it.html

### 24. DomusBiri
- **id:** `0d719f0b-f18b-4d55-8c54-58d2798c632a`
- **source:** onboarding
- **slug:** `domusbiri-bracciano`
- **città:** Bracciano
- **indirizzo:** Via G. Argenti, 19, 00062 Lungolago RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domusbiri-bracciano
- **sito:** https://www.domusbiri.com/
- **Google Maps:** https://maps.google.com/?cid=17076183024271786601&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domusbiri-bracciano.it.html

### 25. Ecoalbergo Bracciano
- **id:** `f3ef3a9c-d331-4dd7-b0ea-fe16d7daa7cf`
- **source:** onboarding
- **slug:** `ecoalbergo-bracciano-bracciano`
- **città:** Bracciano
- **indirizzo:** Piazza Giuseppe Mazzini, 12, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ecoalbergo-bracciano-bracciano
- **sito:** https://milanit.cyou/ecoalbergo-bracciano-39diyy
- **Google Maps:** https://maps.google.com/?cid=10539355648572248254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ecoalbergo-bracciano-bracciano.it.html

### 26. Granducato di Bracciano - Suite Duomo
- **id:** `97edd747-6827-4d08-af2c-2625e7d5f72d`
- **source:** onboarding
- **slug:** `granducato-di-bracciano-suite-duomo-bracciano`
- **città:** Bracciano
- **indirizzo:** Via Della Rotonda, 16, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/granducato-di-bracciano-suite-duomo-bracciano
- **sito:** https://granducato.eu/duomo/
- **Google Maps:** https://maps.google.com/?cid=15125189653722786697&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/granducato-di-bracciano-suite-duomo-bracciano.it.html

### 27. La Gismonda
- **id:** `c00f8efa-3693-4d67-8188-d413f85583cc`
- **source:** onboarding
- **slug:** `la-gismonda-bracciano`
- **città:** Bracciano
- **indirizzo:** Via della Cisterna, 6, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gismonda-bracciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11625840343704933789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gismonda-bracciano.it.html

### 28. Le camere di Vittoria
- **id:** `369e0399-468d-4e71-bbeb-2d05c388eeae`
- **source:** onboarding
- **slug:** `le-camere-di-vittoria-bracciano`
- **città:** Bracciano
- **indirizzo:** Via Giulio Volpi, 7, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-camere-di-vittoria-bracciano
- **sito:** https://lecameredivittoria.it/
- **Google Maps:** https://maps.google.com/?cid=13250961070719447158&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-camere-di-vittoria-bracciano.it.html

### 29. Poggio delle Molare
- **id:** `d782fdae-61b6-4b28-88aa-17bbc19c3ced`
- **source:** onboarding
- **slug:** `poggio-delle-molare-bracciano`
- **città:** Bracciano
- **indirizzo:** Via delle Molare, 10, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-delle-molare-bracciano
- **sito:** http://www.poggiodellemolare.it/
- **Google Maps:** https://maps.google.com/?cid=4840949701018993904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-delle-molare-bracciano.it.html

### 30. Vigna Caio Relais & Spa
- **id:** `e7bb2b28-c0e9-42e3-ba06-346ec641083b`
- **source:** onboarding
- **slug:** `vigna-caio-relais-spa-bracciano`
- **città:** Bracciano
- **indirizzo:** Via del Riposo, 1, 00062 Bracciano RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vigna-caio-relais-spa-bracciano
- **sito:** https://www.vignacaio.com/
- **Google Maps:** https://maps.google.com/?cid=13981694417674275636&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vigna-caio-relais-spa-bracciano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

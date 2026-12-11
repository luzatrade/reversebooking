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

## Batch 628 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Chalet Resort Al Vecchio Fienile - SUITES con sauna e cromoterapia - VAL DI FIEMME - Dolomiti del Trentino
- **id:** `8d38161e-427c-4d21-9854-1cc52ef6465a`
- **source:** onboarding
- **slug:** `chalet-resort-al-vecchio-fienile-suites-con-saun-valfloriana`
- **città:** Valfloriana
- **indirizzo:** Frazione Dorà, 48, 38040 Valfloriana TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/chalet-resort-al-vecchio-fienile-suites-con-saun-valfloriana
- **sito:** https://www.alvecchiofienile.it/
- **Google Maps:** https://maps.google.com/?cid=5491294259169254416&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/chalet-resort-al-vecchio-fienile-suites-con-saun-valfloriana.it.html

### 2. Hotel Residence 3 Signori - Ski & Bike Spa Resort
- **id:** `a153dc5a-be84-4889-be2d-07541632b92f`
- **source:** onboarding
- **slug:** `hotel-residence-3-signori-ski-bike-spa-resort-valfurva`
- **città:** Valfurva
- **indirizzo:** Via Vedich, 17, 23030 Valfurva SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-3-signori-ski-bike-spa-resort-valfurva
- **sito:** https://www.3signori.it/
- **Google Maps:** https://maps.google.com/?cid=9978839487064319276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-3-signori-ski-bike-spa-resort-valfurva.it.html

### 3. Agriturismo Ca' di Racc
- **id:** `791f32a0-b412-42a8-96f0-4074c1610af6`
- **source:** onboarding
- **slug:** `agriturismo-ca-di-racc-valgoglio`
- **città:** Valgoglio
- **indirizzo:** Loc. Selvadagnone, snc, 24020 Valgoglio BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-di-racc-valgoglio
- **sito:** http://www.agriturismocadiracc.it/
- **Google Maps:** https://maps.google.com/?cid=9941604773944424669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-di-racc-valgoglio.it.html

### 4. Maison Bovard
- **id:** `e38b17e4-c785-4fbf-ac8c-a47e013ead1a`
- **source:** onboarding
- **slug:** `maison-bovard-valgrisenche`
- **città:** Valgrisenche
- **indirizzo:** Gerbelle, 16, 11010 Valgrisenche AO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-bovard-valgrisenche
- **sito:** http://www.maisonbovard.com/
- **Google Maps:** https://maps.google.com/?cid=17428525591867654720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-bovard-valgrisenche.it.html

### 5. B&B Bdieci
- **id:** `f6e27140-856d-4a20-9ec0-35b08f0f6ee7`
- **source:** onboarding
- **slug:** `b-b-bdieci-valguarnera-caropepe`
- **città:** Valguarnera Caropepe
- **indirizzo:** Via Bari, 10, 94019 Valguarnera Caropepe EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bdieci-valguarnera-caropepe
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2784309989752586128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bdieci-valguarnera-caropepe.it.html

### 6. Il Centro Short Lets
- **id:** `f014d003-e2ed-486a-acee-6850fdef50ae`
- **source:** onboarding
- **slug:** `il-centro-short-lets-valguarnera-caropepe`
- **città:** Valguarnera Caropepe
- **indirizzo:** Via Luigi Capuana, 2, 94019 Valguarnera Caropepe EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-centro-short-lets-valguarnera-caropepe
- **sito:** https://bb-del-centro.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=14189928172479883284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-centro-short-lets-valguarnera-caropepe.it.html

### 7. La dimora di Ipno
- **id:** `2917011b-fbe8-485e-b722-0986b0dc9838`
- **source:** onboarding
- **slug:** `la-dimora-di-ipno-vallata`
- **città:** Vallata
- **indirizzo:** Corso J. F. Kennedy, 145, 83059 Vallata AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-di-ipno-vallata
- **sito:** https://www.ladimoradiipno.com/
- **Google Maps:** https://maps.google.com/?cid=9359560317566729235&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-di-ipno-vallata.it.html

### 8. Agriturismo Aurivu
- **id:** `3c58a74b-5516-421b-9122-b658479ae65e`
- **source:** onboarding
- **slug:** `agriturismo-aurivu-vallebona`
- **città:** Vallebona
- **indirizzo:** Via G. Matteotti, 34, 18012 Vallebona IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-aurivu-vallebona
- **sito:** http://www.aurivu.com/
- **Google Maps:** https://maps.google.com/?cid=16622449449529072170&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-aurivu-vallebona.it.html

### 9. Albergo Piccolo Paradiso
- **id:** `b509ca8f-30b3-402b-ae07-82c0ee03c510`
- **source:** onboarding
- **slug:** `albergo-piccolo-paradiso-vallecrosia`
- **città:** Vallecrosia
- **indirizzo:** Via G. Marconi, 101, 18019 Vallecrosia al Mare IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-piccolo-paradiso-vallecrosia
- **sito:** https://albergopiccoloparadiso.com/
- **Google Maps:** https://maps.google.com/?cid=15938030291668986559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-piccolo-paradiso-vallecrosia.it.html

### 10. Raphael Hotel
- **id:** `db57ea4d-ec96-47f5-8338-5773166ccb22`
- **source:** onboarding
- **slug:** `raphael-hotel-vallecrosia`
- **città:** Vallecrosia
- **indirizzo:** Via Angeli Custodi, 128, 18019 Vallecrosia IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/raphael-hotel-vallecrosia
- **sito:** http://www.hotelraphaelhotel.com/
- **Google Maps:** https://maps.google.com/?cid=17220231955162378164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/raphael-hotel-vallecrosia.it.html

### 11. HOTEL ARIADIMARI
- **id:** `a8892a60-34b4-4eba-9ec3-0500b7af62bc`
- **source:** onboarding
- **slug:** `hotel-ariadimari-valledoria`
- **città:** Valledoria
- **indirizzo:** Via Regina Elena, 78, 07039 Valledoria SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ariadimari-valledoria
- **sito:** http://www.ariadimari.it/
- **Google Maps:** https://maps.google.com/?cid=9789576789056903704&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ariadimari-valledoria.it.html

### 12. Hotel La Ciaccia
- **id:** `7409ccaa-9689-461d-ab00-27fd828cd4f6`
- **source:** onboarding
- **slug:** `hotel-la-ciaccia-valledoria`
- **città:** Valledoria
- **indirizzo:** Via Cristoforo Colombo, 28, 07039 Valledoria SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-ciaccia-valledoria
- **sito:** http://hotellaciaccia.com/
- **Google Maps:** https://maps.google.com/?cid=5803395591947042348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-ciaccia-valledoria.it.html

### 13. Hotel Tartaruga Bianca
- **id:** `3c969063-281b-4c9d-b38d-eb94421d8db6`
- **source:** onboarding
- **slug:** `hotel-tartaruga-bianca-valledoria`
- **città:** Valledoria
- **indirizzo:** Via Cristoforo Colombo, 43, 07039 Valledoria SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tartaruga-bianca-valledoria
- **sito:** https://www.hotel-tartarugabianca-sardegna.it/
- **Google Maps:** https://maps.google.com/?cid=5792922901243448122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tartaruga-bianca-valledoria.it.html

### 14. Il Ginepro
- **id:** `38847d12-f08f-4a84-b60f-79919005ecc1`
- **source:** onboarding
- **slug:** `il-ginepro-valledoria`
- **città:** Valledoria
- **indirizzo:** Via Regina Elena, 111, 07039 Valledoria SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ginepro-valledoria
- **sito:** http://www.valledoria-ilginepro.it/
- **Google Maps:** https://maps.google.com/?cid=9044142892197285849&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ginepro-valledoria.it.html

### 15. La Foce Village&Camping
- **id:** `e5e8237b-697a-4c6e-9717-e4b2a0c498f3`
- **source:** onboarding
- **slug:** `la-foce-village-camping-valledoria`
- **città:** Valledoria
- **indirizzo:** Via Ampurias, 110, 07039 Valledoria SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-foce-village-camping-valledoria
- **sito:** http://www.foce.it/
- **Google Maps:** https://maps.google.com/?cid=6626730206787441271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-foce-village-camping-valledoria.it.html

### 16. Borgo alla Sorgente, Lago di Garda, antica dimora
- **id:** `0d60ec9c-450e-4caa-acdd-9a4bc249a865`
- **source:** onboarding
- **slug:** `borgo-alla-sorgente-lago-di-garda-antica-dimora-vallio-terme`
- **città:** Vallio Terme
- **indirizzo:** Via Sopranico, 51, 25080 Vallio Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-alla-sorgente-lago-di-garda-antica-dimora-vallio-terme
- **sito:** http://www.borgoallasorgente.it/
- **Google Maps:** https://maps.google.com/?cid=17967225755423597297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-alla-sorgente-lago-di-garda-antica-dimora-vallio-terme.it.html

### 17. Locanda Ferandi
- **id:** `5f46c257-8afd-4da9-abb7-613242791ff4`
- **source:** onboarding
- **slug:** `locanda-ferandi-vallio-terme`
- **città:** Vallio Terme
- **indirizzo:** Via Roma, 22, 25080 Vallio Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ferandi-vallio-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3747912043679272713&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ferandi-vallio-terme.it.html

### 18. Villa Cesarina
- **id:** `26ee59fd-0269-4ca2-8275-a74c5dbf3f13`
- **source:** onboarding
- **slug:** `villa-cesarina-vallio-terme`
- **città:** Vallio Terme
- **indirizzo:** Via Roma, 63, 25080 Vallio Terme BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cesarina-vallio-terme
- **sito:** http://www.villacesarina.it/
- **Google Maps:** https://maps.google.com/?cid=16069848902952404241&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cesarina-vallio-terme.it.html

### 19. La Casa al Piccolo Borgo
- **id:** `a9b17e1e-8624-4815-b367-2304e19205df`
- **source:** onboarding
- **slug:** `la-casa-al-piccolo-borgo-vallo-della-lucania`
- **città:** Vallo della Lucania
- **indirizzo:** Via San Salvatore, 1, 84040 Vallo della Lucania SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-al-piccolo-borgo-vallo-della-lucania
- **sito:** https://www.lacasaalpiccoloborgo.it/
- **Google Maps:** https://maps.google.com/?cid=221697840919276666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-al-piccolo-borgo-vallo-della-lucania.it.html

### 20. Ruggiero Park Hotel
- **id:** `5a44b0b0-4820-4c1d-ac6f-21fdeddc4bcb`
- **source:** onboarding
- **slug:** `ruggiero-park-hotel-vallo-della-lucania`
- **città:** Vallo della Lucania
- **indirizzo:** Via Antonio della Gatta, 22, 84078 Vallo della Lucania SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ruggiero-park-hotel-vallo-della-lucania
- **sito:** http://www.ruggieroparkhotel.com/
- **Google Maps:** https://maps.google.com/?cid=3782876371309816484&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ruggiero-park-hotel-vallo-della-lucania.it.html

### 21. Hotel Baia di Pare
- **id:** `69663e07-43b3-4440-bbdc-effd76a438a3`
- **source:** onboarding
- **slug:** `hotel-baia-di-pare-valmadrera`
- **città:** Valmadrera
- **indirizzo:** Via Frazione Parè, 35, 23868 Valmadrera LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-baia-di-pare-valmadrera
- **sito:** https://hotelbaiadiparevalmadrera.top/
- **Google Maps:** https://maps.google.com/?cid=12962929119113919896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-baia-di-pare-valmadrera.it.html

### 22. Hotel Bellavista
- **id:** `857e467e-1d2e-4767-bb25-6483bc65e2bb`
- **source:** onboarding
- **slug:** `hotel-bellavista-valmadrera`
- **città:** Valmadrera
- **indirizzo:** Frazione Parè, 87, 23868 Valmadrera LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-valmadrera
- **sito:** http://www.hbvl.it/
- **Google Maps:** https://maps.google.com/?cid=8601682673976906845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-valmadrera.it.html

### 23. Hotel Villa Giulia - Ristorante Al Terrazzo
- **id:** `859b7a15-872b-4bdb-aea2-3484ee548bd0`
- **source:** onboarding
- **slug:** `hotel-villa-giulia-ristorante-al-terrazzo-canzo`
- **città:** Valmadrera
- **indirizzo:** Frazione Parè, 73, 23868 Valmadrera LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-giulia-ristorante-al-terrazzo-canzo
- **sito:** https://www.villagiulia-alterrazzo.com/
- **Google Maps:** https://maps.google.com/?cid=13668451123853828439&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-giulia-ristorante-al-terrazzo-canzo.it.html

### 24. La Tana del Luppolo
- **id:** `08f7827a-2c87-4a58-9d77-c3094b78c618`
- **source:** onboarding
- **slug:** `la-tana-del-luppolo-valmadrera`
- **città:** Valmadrera
- **indirizzo:** Via Lecco, 5, 23868 Valmadrera LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-tana-del-luppolo-valmadrera
- **sito:** http://www.beblatanadelluppolo.it/
- **Google Maps:** https://maps.google.com/?cid=4565370906327673382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-tana-del-luppolo-valmadrera.it.html

### 25. B&B La Chioccia - Affittacamere
- **id:** `70de445c-e2f5-40b8-a71f-6728088e4edb`
- **source:** onboarding
- **slug:** `b-b-la-chioccia-affittacamere-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Genazzano, 23, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-chioccia-affittacamere-valmontone
- **sito:** https://www.beblachiocciavalmontone.com/
- **Google Maps:** https://maps.google.com/?cid=16043341653908602216&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-chioccia-affittacamere-valmontone.it.html

### 26. B&B Rainbow Sweet Rooms Valmontone
- **id:** `99e6e1fe-2438-49ab-bcdd-fa148cd4a44a`
- **source:** onboarding
- **slug:** `b-b-rainbow-sweet-rooms-valmontone-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Molino S. Giovanni, 57, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rainbow-sweet-rooms-valmontone-valmontone
- **sito:** https://suristravelexperience.eu/rainbow-sweet-rooms-italy
- **Google Maps:** https://maps.google.com/?cid=797333847214151699&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rainbow-sweet-rooms-valmontone-valmontone.it.html

### 27. B&B Stazione Valmontone
- **id:** `c9bc23c8-6840-4f7e-884b-c2437e7f655a`
- **source:** onboarding
- **slug:** `b-b-stazione-valmontone-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Casilina, 421/a, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stazione-valmontone-valmontone
- **sito:** http://www.bedstazionevalmontone.it/
- **Google Maps:** https://maps.google.com/?cid=5528177751266767900&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stazione-valmontone-valmontone.it.html

### 28. B&B Terra del Sole Valmontone
- **id:** `ecbcaa7c-cb72-4790-a8d6-7cace7b0b2f4`
- **source:** onboarding
- **slug:** `b-b-terra-del-sole-valmontone-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Artena, 68b, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terra-del-sole-valmontone-valmontone
- **sito:** http://www.terradelsolevalmontone.it/
- **Google Maps:** https://maps.google.com/?cid=6801731874491698394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terra-del-sole-valmontone-valmontone.it.html

### 29. B&B Valmontone - Al Castagneto
- **id:** `07944b14-c4ec-4757-ab8e-aac0b11ee8df`
- **source:** onboarding
- **slug:** `b-b-valmontone-al-castagneto-valmontone`
- **città:** Valmontone
- **indirizzo:** Colle Mezzopane, 22E, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valmontone-al-castagneto-valmontone
- **sito:** https://bb-valmontone-al-castagneto.dormireinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=12603054565365970933&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valmontone-al-castagneto-valmontone.it.html

### 30. B&B Valmontone The little paradise
- **id:** `cc8d10b2-cb5f-484a-9a7c-65a9293cf358`
- **source:** onboarding
- **slug:** `b-b-valmontone-the-little-paradise-valmontone`
- **città:** Valmontone
- **indirizzo:** Via Filippo Turati, 19, 00038 Valmontone RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valmontone-the-little-paradise-valmontone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9389118379067860738&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valmontone-the-little-paradise-valmontone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

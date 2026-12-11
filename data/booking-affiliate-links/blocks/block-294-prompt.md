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

## Batch 294 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Relais Il Marchese del Grillo
- **id:** `8329c590-6850-460e-bab5-fb3ac1ec9fc8`
- **source:** onboarding
- **slug:** `relais-il-marchese-del-grillo-capriglio`
- **città:** Capriglio
- **indirizzo:** Via Serra, 7, 14100 Capriglio AT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-marchese-del-grillo-capriglio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10964510105203143742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-marchese-del-grillo-capriglio.it.html

### 2. Hotel alla Posta
- **id:** `11db51db-40d2-4e06-b475-603d87ad37b7`
- **source:** onboarding
- **slug:** `hotel-alla-posta-arsi`
- **città:** Caprile
- **indirizzo:** Piazza O. Dogliani, 19, 32023 Caprile BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-alla-posta-arsi
- **sito:** http://hotelposta.com/
- **Google Maps:** https://maps.google.com/?cid=10492023479583509632&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-alla-posta-arsi.it.html

### 3. Hotel Monte Civetta
- **id:** `ec129d86-6b69-4958-909b-40f2ba9df40d`
- **source:** onboarding
- **slug:** `hotel-monte-civetta-alleghe`
- **città:** Caprile
- **indirizzo:** Via Nazionale, 22, 32022 Caprile BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-monte-civetta-alleghe
- **sito:** http://www.hotelmontecivetta.it/
- **Google Maps:** https://maps.google.com/?cid=140567560002069827&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-monte-civetta-alleghe.it.html

### 4. Ristorante Albergo bar Noveis
- **id:** `89585274-d039-46ff-87a4-7a7396caa560`
- **source:** onboarding
- **slug:** `ristorante-albergo-bar-noveis-caprile`
- **città:** Caprile
- **indirizzo:** Frazione Noveis, 20, 13864 Caprile BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-bar-noveis-caprile
- **sito:** https://m.facebook.com/p/Ristorante-Noveis-100083087842648/
- **Google Maps:** https://maps.google.com/?cid=17958147989676781357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-bar-noveis-caprile.it.html

### 5. Agriturismo Cà del Baldo
- **id:** `7cbc8bcb-aa21-4100-94bb-14d9bff68409`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-baldo-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via Cappuccini, 32, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-baldo-caprino-veronese
- **sito:** http://www.cadelbaldo.com/
- **Google Maps:** https://maps.google.com/?cid=10418714212531860576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-baldo-caprino-veronese.it.html

### 6. Agriturismo Ca' del Laki
- **id:** `8a3c9e6c-8330-4004-b18e-4159971471c7`
- **source:** onboarding
- **slug:** `agriturismo-ca-del-laki-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Loc casette di, 8 Gaon VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-del-laki-caprino-veronese
- **sito:** https://agriturismocadellaki.it/
- **Google Maps:** https://maps.google.com/?cid=1189972009193411676&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-del-laki-caprino-veronese.it.html

### 7. Albergo Belvedere S.N.C. Di Lenotti Gianluigi & C.
- **id:** `7c9161bb-b375-480f-a8b3-da1ebe59a340`
- **source:** onboarding
- **slug:** `albergo-belvedere-s-n-c-di-lenotti-gianluigi-c-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via Pineta Sperane, 49, 37010 San Zeno di Montagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-belvedere-s-n-c-di-lenotti-gianluigi-c-caprino-veronese
- **sito:** http://www.hotelbelvedere-sanzenodimontagna.it/
- **Google Maps:** https://maps.google.com/?cid=6230603944713514494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-belvedere-s-n-c-di-lenotti-gianluigi-c-caprino-veronese.it.html

### 8. Albergo Sole S.A.S
- **id:** `bead0f46-99a8-4ae4-8d4b-d1124a36eab5`
- **source:** onboarding
- **slug:** `albergo-sole-s-a-s-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Contrada Cà Schena, 1, 37010 San Zeno di Montagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-sole-s-a-s-caprino-veronese
- **sito:** http://www.albergosole.com/
- **Google Maps:** https://maps.google.com/?cid=15336283054846429045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-sole-s-a-s-caprino-veronese.it.html

### 9. B&B Fontana Rosa
- **id:** `3cfec0df-d4ea-4599-b669-940c7547f874`
- **source:** onboarding
- **slug:** `b-b-fontana-rosa-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Località Caiar, 18, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fontana-rosa-caprino-veronese
- **sito:** https://beb.it/fontanarosa
- **Google Maps:** https://maps.google.com/?cid=8566486010323187036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fontana-rosa-caprino-veronese.it.html

### 10. CORTE CAIAR Bed&Breakfast
- **id:** `abd3ebc1-d5a3-42ef-aea0-badc9fae927d`
- **source:** onboarding
- **slug:** `corte-caiar-bed-breakfast-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** CORTE CAIAR Bed&Breakfast, Località Caiar, 24, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-caiar-bed-breakfast-caprino-veronese
- **sito:** http://www.cortecaiar.com/
- **Google Maps:** https://maps.google.com/?cid=638145664488439905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-caiar-bed-breakfast-caprino-veronese.it.html

### 11. GardaZen Suites
- **id:** `d556a3ff-5558-4ed3-a8e4-d70d5bb79eee`
- **source:** onboarding
- **slug:** `gardazen-suites-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via Monte Baldo, 24, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gardazen-suites-caprino-veronese
- **sito:** https://www.gardazen.com/
- **Google Maps:** https://maps.google.com/?cid=2711460524597289970&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gardazen-suites-caprino-veronese.it.html

### 12. Hotel Bellavista San Zeno di Montagna
- **id:** `aab241af-83cc-47c8-bb3e-e611fc8f6cb7`
- **source:** onboarding
- **slug:** `hotel-bellavista-san-zeno-di-montagna-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Contrada Cà Montagna, 1, 37010 San Zeno di Montagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bellavista-san-zeno-di-montagna-caprino-veronese
- **sito:** https://www.bellavistahotel.eu/?utm_source=googlemybusiness&utm_medium=mybusiness
- **Google Maps:** https://maps.google.com/?cid=5124153215581284998&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bellavista-san-zeno-di-montagna-caprino-veronese.it.html

### 13. Locanda Al Centrale
- **id:** `078fc41d-139b-4ecd-8fff-96ce065bad1c`
- **source:** onboarding
- **slug:** `locanda-al-centrale-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via G. Mazzini, 29, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-al-centrale-caprino-veronese
- **sito:** https://easyit.cyou/locanda-al-centrale-oaj9ot
- **Google Maps:** https://maps.google.com/?cid=6580326436428314670&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-al-centrale-caprino-veronese.it.html

### 14. Locanda Cà del Ponte
- **id:** `1cdfad9d-842d-4087-be83-8e4d30d28384`
- **source:** onboarding
- **slug:** `locanda-ca-del-ponte-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via Costabella, 43, 37010 Albaré Stazione VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-ca-del-ponte-caprino-veronese
- **sito:** http://www.cadelponte.it/
- **Google Maps:** https://maps.google.com/?cid=8380610654058758767&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-ca-del-ponte-caprino-veronese.it.html

### 15. Palazzo di Primavera Guest House
- **id:** `1836b02b-15ff-42c1-b827-5aa76452d971`
- **source:** onboarding
- **slug:** `palazzo-di-primavera-guest-house-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Piazza Vittoria, 4, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-di-primavera-guest-house-caprino-veronese
- **sito:** http://www.palazzodiprimavera.it/
- **Google Maps:** https://maps.google.com/?cid=9273916558348933765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-di-primavera-guest-house-caprino-veronese.it.html

### 16. Park Hotel Jolanda
- **id:** `15a3265a-7b3e-467a-916d-b3b09a450210`
- **source:** onboarding
- **slug:** `park-hotel-jolanda-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Via degli Alpini, 7, 37010 San Zeno di Montagna VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-jolanda-caprino-veronese
- **sito:** https://www.chincherinihotels.com/hotels/park-hotel-jolanda
- **Google Maps:** https://maps.google.com/?cid=2899714063705102227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-jolanda-caprino-veronese.it.html

### 17. POGGIO CAIAR Bed & Breakfast
- **id:** `6e58ecc0-5344-46ce-86ce-388447e20b6d`
- **source:** onboarding
- **slug:** `poggio-caiar-bed-breakfast-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Località Caiar, 28, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-caiar-bed-breakfast-caprino-veronese
- **sito:** http://www.poggiocaiar.it/
- **Google Maps:** https://maps.google.com/?cid=10843001367022852917&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-caiar-bed-breakfast-caprino-veronese.it.html

### 18. Relais Fontana Rosa
- **id:** `24e81770-ff5c-4849-9069-19ee9114af32`
- **source:** onboarding
- **slug:** `relais-fontana-rosa-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Località Caiar, 18, 37013 Caiar VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-fontana-rosa-caprino-veronese
- **sito:** http://relaisfontanarosa.it/
- **Google Maps:** https://maps.google.com/?cid=4983387533362776518&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-fontana-rosa-caprino-veronese.it.html

### 19. Tenuta La Presa
- **id:** `210ff53c-6bca-47e9-9ddf-3d192b5f32dc`
- **source:** onboarding
- **slug:** `tenuta-la-presa-caprino-veronese`
- **città:** Caprino Veronese
- **indirizzo:** Loc. La Presa, 1, 37013 Caprino Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-presa-caprino-veronese
- **sito:** http://www.tenutalapresa.it/
- **Google Maps:** https://maps.google.com/?cid=16894036846375219754&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-presa-caprino-veronese.it.html

### 20. Azienda Agricola Ricci Curbastro
- **id:** `48aafd2c-f198-4fbc-984f-c095fe709c3a`
- **source:** onboarding
- **slug:** `azienda-agricola-ricci-curbastro-capriolo`
- **città:** Capriolo
- **indirizzo:** Via Adro, 37, 25031 Capriolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-ricci-curbastro-capriolo
- **sito:** http://www.riccicurbastro.it/
- **Google Maps:** https://maps.google.com/?cid=10480042474669470801&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-ricci-curbastro-capriolo.it.html

### 21. B&B Civico 69 Franciacorta
- **id:** `4c6aa652-8ebe-4527-a306-6169265ca982`
- **source:** onboarding
- **slug:** `b-b-civico-69-franciacorta-capriolo`
- **città:** Capriolo
- **indirizzo:** Via Giovanni Pascoli, 1, 25031 Capriolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-civico-69-franciacorta-capriolo
- **sito:** https://www.civico69franciacorta.com/
- **Google Maps:** https://maps.google.com/?cid=1235428666346796250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-civico-69-franciacorta-capriolo.it.html

### 22. Casitamia
- **id:** `04e76792-b2aa-4288-be53-560c3bb979b0`
- **source:** onboarding
- **slug:** `casitamia-capriolo`
- **città:** Capriolo
- **indirizzo:** Via del Dossello, 42, 25049 Clusane BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casitamia-capriolo
- **sito:** https://www.casitamia-rooms.com/
- **Google Maps:** https://maps.google.com/?cid=5875831649960957392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casitamia-capriolo.it.html

### 23. Corte Lantieri Ristorante Agriturismo
- **id:** `b8012e87-cd66-4a3f-abb4-05d1bd6a1bf4`
- **source:** onboarding
- **slug:** `corte-lantieri-ristorante-agriturismo-capriolo`
- **città:** Capriolo
- **indirizzo:** Via Videtti, 23, 25031 Capriolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-lantieri-ristorante-agriturismo-capriolo
- **sito:** http://www.cortelantieri.it/
- **Google Maps:** https://maps.google.com/?cid=16284204159431708152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-lantieri-ristorante-agriturismo-capriolo.it.html

### 24. Ripa Del Bosco
- **id:** `d595a177-6064-4be4-852f-3785126694e8`
- **source:** onboarding
- **slug:** `ripa-del-bosco-capriolo`
- **città:** Capriolo
- **indirizzo:** Via Valle, 21, 25031 Capriolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ripa-del-bosco-capriolo
- **sito:** http://www.ripadelbosco.it/
- **Google Maps:** https://maps.google.com/?cid=15797323339185772392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ripa-del-bosco-capriolo.it.html

### 25. Sole della Franciacorta - Hotel & Restaurant
- **id:** `4b61aeb4-46b5-4c29-9436-979ee414f3f1`
- **source:** onboarding
- **slug:** `sole-della-franciacorta-hotel-restaurant-adrara-san-martino`
- **città:** Capriolo
- **indirizzo:** Via Sarnico, 2, 25031 Capriolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sole-della-franciacorta-hotel-restaurant-adrara-san-martino
- **sito:** http://www.soledellafranciacorta.it/
- **Google Maps:** https://maps.google.com/?cid=7905896690125412806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sole-della-franciacorta-hotel-restaurant-adrara-san-martino.it.html

### 26. ACCADEMIA VINE LODGE
- **id:** `e5895a8b-c2db-4fdb-ac88-6ff9f6fb93cb`
- **source:** onboarding
- **slug:** `accademia-vine-lodge-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via degli Alpini, 2, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/accademia-vine-lodge-capriva-del-friuli
- **sito:** http://www.accademiavinelodge.it/
- **Google Maps:** https://maps.google.com/?cid=16691459848445661210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/accademia-vine-lodge-capriva-del-friuli.it.html

### 27. Affittacamere Dal Rosso
- **id:** `6d40081c-eea6-42b7-a956-5c5d1d27712a`
- **source:** onboarding
- **slug:** `affittacamere-dal-rosso-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Località Scedina, 25, 34070 San Floriano del Collio GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-dal-rosso-capriva-del-friuli
- **sito:** https://www.facebook.com/dalrossocamereinaffitto/
- **Google Maps:** https://maps.google.com/?cid=13668692687164367729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-dal-rosso-capriva-del-friuli.it.html

### 28. Al Pompiere - Wine and rooms
- **id:** `173c9376-90ba-437a-8cca-16eaad674a4f`
- **source:** onboarding
- **slug:** `al-pompiere-wine-and-rooms-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Sant'Antonio, 2, 34070 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-pompiere-wine-and-rooms-capriva-del-friuli
- **sito:** http://www.schiopetto.it/al-pompiere/
- **Google Maps:** https://maps.google.com/?cid=17669125218455746834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-pompiere-wine-and-rooms-capriva-del-friuli.it.html

### 29. Albergo da Gon - Cormons
- **id:** `4525b891-e200-41ad-93a3-d094eb7589ab`
- **source:** onboarding
- **slug:** `albergo-da-gon-cormons-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via G. Donizetti, 15b, 34071 Borgnano GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-da-gon-cormons-capriva-del-friuli
- **sito:** http://www.hoteldagon.it/
- **Google Maps:** https://maps.google.com/?cid=3425210372602505871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-da-gon-cormons-capriva-del-friuli.it.html

### 30. Appartamenti nelle Vigne
- **id:** `34d8eaff-cc20-46b4-8541-b0926d9ee35d`
- **source:** onboarding
- **slug:** `appartamenti-nelle-vigne-capriva-del-friuli`
- **città:** Capriva del Friuli
- **indirizzo:** Via Spessa, 10, 34071 Capriva del Friuli GO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamenti-nelle-vigne-capriva-del-friuli
- **sito:** http://www.castellodispessa.it/
- **Google Maps:** https://maps.google.com/?cid=1405381535676429739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamenti-nelle-vigne-capriva-del-friuli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

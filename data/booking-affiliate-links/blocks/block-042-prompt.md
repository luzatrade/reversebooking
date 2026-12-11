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

## Batch 042 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Dimora di Igea
- **id:** `3aef46f3-6c32-4cd2-94ed-9851ff6d1e6a`
- **source:** onboarding
- **slug:** `b-b-dimora-di-igea-alfano`
- **città:** Alfano
- **indirizzo:** Via Madonna Della Neve, 84060 Massicelle SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-di-igea-alfano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7551489331245730980&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-di-igea-alfano.it.html

### 2. B&B Domus Olea
- **id:** `76505a6a-87c0-4288-aeed-ab62c78028ae`
- **source:** onboarding
- **slug:** `b-b-domus-olea-alfano`
- **città:** Alfano
- **indirizzo:** Via Scazzaro, 1, 84070 Policastro Bussentino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-domus-olea-alfano
- **sito:** https://danielstravelexperience.eu/domus-olea-policastro-bussentino-italy
- **Google Maps:** https://maps.google.com/?cid=15696254544686691748&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-domus-olea-alfano.it.html

### 3. B&B Donna Maja
- **id:** `66cfea94-f3a6-479e-8934-cc38e96d090b`
- **source:** onboarding
- **slug:** `b-b-donna-maja-alfano`
- **città:** Alfano
- **indirizzo:** Via Donna Maria, 84051 San Severino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-donna-maja-alfano
- **sito:** https://www.facebook.com/DonnaMajaPalinuro/
- **Google Maps:** https://maps.google.com/?cid=4754617923352257133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-donna-maja-alfano.it.html

### 4. B&B El Dorado
- **id:** `e8771b92-020e-4b19-80c5-d2da3fbc0717`
- **source:** onboarding
- **slug:** `b-b-el-dorado-alfano`
- **città:** Alfano
- **indirizzo:** VIA ISCA S. STEFANO, 58 A, 84051 Palinuro SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-el-dorado-alfano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15153732139963523044&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-el-dorado-alfano.it.html

### 5. B&B Il Vicoletto Del Casale
- **id:** `aa2d6234-1955-4d7a-9be8-77e4f0a4aa0a`
- **source:** onboarding
- **slug:** `b-b-il-vicoletto-del-casale-alfano`
- **città:** Alfano
- **indirizzo:** Via Generale Imbriaco, 41 84050 Foria, 84051 Centola SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicoletto-del-casale-alfano
- **sito:** http://www.ilvicolettodelcasale.it/
- **Google Maps:** https://maps.google.com/?cid=10589311965852123030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicoletto-del-casale-alfano.it.html

### 6. Country House la Contadina
- **id:** `d6c4280a-c81d-4b08-aab7-716f22a2c07c`
- **source:** onboarding
- **slug:** `country-house-la-contadina-alfano`
- **città:** Alfano
- **indirizzo:** Localita' Mancelli, snc, 84040 Alfano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-la-contadina-alfano
- **sito:** https://www.lacontadinacountryhouse.it/
- **Google Maps:** https://maps.google.com/?cid=8881900700845124598&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-la-contadina-alfano.it.html

### 7. Dimora Villa Rita
- **id:** `80da5f31-0e32-4e69-b36b-bdc4d81e35e3`
- **source:** onboarding
- **slug:** `dimora-villa-rita-alfano`
- **città:** Alfano
- **indirizzo:** Via del Mare, 37, 84060 Acquavena SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-villa-rita-alfano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12398997571128376856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-villa-rita-alfano.it.html

### 8. Mansarda Fiorita
- **id:** `eba3ef8b-0ffd-42b5-90cc-ac288913824b`
- **source:** onboarding
- **slug:** `mansarda-fiorita-alfano`
- **città:** Alfano
- **indirizzo:** Contrada Pozzo, 43, 84060 Abatemarco SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mansarda-fiorita-alfano
- **sito:** https://ricardostravelexperience.eu/mansarda-fiorita-italy
- **Google Maps:** https://maps.google.com/?cid=18244016148827486782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mansarda-fiorita-alfano.it.html

### 9. Statera Hotel Village
- **id:** `3d64d37b-9bf7-41e6-bf18-6e0e46a302fc`
- **source:** onboarding
- **slug:** `statera-hotel-village-alfano`
- **città:** Alfano
- **indirizzo:** via Ferrovia, 84040 Celle di Bulgheria SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/statera-hotel-village-alfano
- **sito:** http://www.staterahotelvillage.it/
- **Google Maps:** https://maps.google.com/?cid=11676345715919459608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/statera-hotel-village-alfano.it.html

### 10. Albergo Il Giardino Del Rio
- **id:** `b937f267-34fa-48a0-a8db-91404b3bdb35`
- **source:** onboarding
- **slug:** `albergo-il-giardino-del-rio-alfedena`
- **città:** Alfedena
- **indirizzo:** Via degli Oschi, 6, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-il-giardino-del-rio-alfedena
- **sito:** http://www.ilgiardinodelrio.it/
- **Google Maps:** https://maps.google.com/?cid=14379534458165380276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-il-giardino-del-rio-alfedena.it.html

### 11. Albergo Leon d'Oro
- **id:** `b56d9ff9-2136-4510-ac08-e10a85f87df4`
- **source:** onboarding
- **slug:** `albergo-leon-d-oro-alfedena`
- **città:** Alfedena
- **indirizzo:** Via Roma, 7, 67030 Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-leon-d-oro-alfedena
- **sito:** https://www.leondorocaraceni.com/
- **Google Maps:** https://maps.google.com/?cid=16457582759040572149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-leon-d-oro-alfedena.it.html

### 12. Alisma Hotel
- **id:** `6c19ef4f-0f47-4a63-87d7-e8b26b4e4419`
- **source:** onboarding
- **slug:** `alisma-hotel-acquaviva-d-isernia`
- **città:** Alfedena
- **indirizzo:** Via della Pinetina, 67030 Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alisma-hotel-acquaviva-d-isernia
- **sito:** http://www.alismahotel.it/
- **Google Maps:** https://maps.google.com/?cid=17484516306802188637&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alisma-hotel-acquaviva-d-isernia.it.html

### 13. B&B Villa Tina
- **id:** `d38304a7-a167-409e-9cd0-d1db7dfad965`
- **source:** onboarding
- **slug:** `b-b-villa-tina-alfedena`
- **città:** Alfedena
- **indirizzo:** SS83, 5, 67030 Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-tina-alfedena
- **sito:** http://www.bbvillatina.com/
- **Google Maps:** https://maps.google.com/?cid=425589740498254224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-tina-alfedena.it.html

### 14. ex Park Hotel Katia
- **id:** `41eb46b1-236a-4acd-9d27-83eca2ed9623`
- **source:** onboarding
- **slug:** `ex-park-hotel-katia-alfedena`
- **città:** Alfedena
- **indirizzo:** Via Roma, 1, 67030 Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ex-park-hotel-katia-alfedena
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15495057299593643613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ex-park-hotel-katia-alfedena.it.html

### 15. Hotel Il Tiglio
- **id:** `2b6f4b21-2144-4def-b01f-58f902949c62`
- **source:** onboarding
- **slug:** `hotel-il-tiglio-alfedena`
- **città:** Alfedena
- **indirizzo:** Via XX Settembre, 132/136, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-tiglio-alfedena
- **sito:** http://www.hoteliltiglio.com/
- **Google Maps:** https://maps.google.com/?cid=467358715457550355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-tiglio-alfedena.it.html

### 16. Hotel La Fenice
- **id:** `3df22a46-3641-4922-9329-d91749daa3d7`
- **source:** onboarding
- **slug:** `hotel-la-fenice-alfedena`
- **città:** Alfedena
- **indirizzo:** Strada Statale 17 Km, 150, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-fenice-alfedena
- **sito:** https://hotellafenice.net/
- **Google Maps:** https://maps.google.com/?cid=12860659795815989103&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-fenice-alfedena.it.html

### 17. Il Girasole Suite & Luxury Private Spa
- **id:** `b307a3f6-3ad1-42e4-b93d-1f5b4e773558`
- **source:** onboarding
- **slug:** `il-girasole-suite-luxury-private-spa-alfedena`
- **città:** Alfedena
- **indirizzo:** Località, Contrada Piana Santa Liberata, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-girasole-suite-luxury-private-spa-alfedena
- **sito:** https://www.booking.com/Share-LFGsRA4
- **Google Maps:** https://maps.google.com/?cid=4281650923594136363&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-girasole-suite-luxury-private-spa-alfedena.it.html

### 18. Il Vicoletto B&B
- **id:** `c8a55dd7-ed23-488d-b8ec-537238083b20`
- **source:** onboarding
- **slug:** `il-vicoletto-b-b-alfedena`
- **città:** Alfedena
- **indirizzo:** Via Casili, 67030 Alfedena AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicoletto-b-b-alfedena
- **sito:** http://www.ilvicolettobeb.it/
- **Google Maps:** https://maps.google.com/?cid=11134230339644409766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicoletto-b-b-alfedena.it.html

### 19. Agriturismo Colombarotto
- **id:** `56c410ed-294f-4496-b2ae-97b4c0490021`
- **source:** onboarding
- **slug:** `agriturismo-colombarotto-alfianello`
- **città:** Alfianello
- **indirizzo:** Alfiano Nuovo, 1, 26010 Alfiano Nuovo CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-colombarotto-alfianello
- **sito:** http://www.colombarotto.com/
- **Google Maps:** https://maps.google.com/?cid=12659225900800935804&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-colombarotto-alfianello.it.html

### 20. Albergo Orzihotel
- **id:** `0a0081af-c285-4079-9a7a-6e1ce8a6e0c6`
- **source:** onboarding
- **slug:** `albergo-orzihotel-alfianello`
- **città:** Alfianello
- **indirizzo:** Via del Commercio, 20, 25030 Zona Artigianale BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-orzihotel-alfianello
- **sito:** http://www.orzihotel.eu/
- **Google Maps:** https://maps.google.com/?cid=3822967882633921192&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-orzihotel-alfianello.it.html

### 21. HC Hotel Il Gelso Pontevico
- **id:** `460f385f-ba0b-4f56-9618-e369bb424d88`
- **source:** onboarding
- **slug:** `hc-hotel-il-gelso-pontevico-alfianello`
- **città:** Alfianello
- **indirizzo:** Strada Francesca, 144, 25026 Chiesuola BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hc-hotel-il-gelso-pontevico-alfianello
- **sito:** http://hotelilgelso.com/
- **Google Maps:** https://maps.google.com/?cid=522073126319693750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hc-hotel-il-gelso-pontevico-alfianello.it.html

### 22. Villa la Canonica
- **id:** `3df32ef3-020f-4336-bc6f-f217852ca93d`
- **source:** onboarding
- **slug:** `villa-la-canonica-alfianello`
- **città:** Alfianello
- **indirizzo:** Via Palazzina, 2, 25022 Padernello BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-la-canonica-alfianello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17152392671410527424&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-la-canonica-alfianello.it.html

### 23. Agriturismo Crealto
- **id:** `0c9fc534-a19a-46e7-ad2f-4c250b35e110`
- **source:** onboarding
- **slug:** `agriturismo-crealto-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Str. Crealto, 6, 15021 Cardona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-crealto-alfiano-natta
- **sito:** https://www.crealto.it/
- **Google Maps:** https://maps.google.com/?cid=316295509886332615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-crealto-alfiano-natta.it.html

### 24. B&B Da nonna Carla
- **id:** `9441e7c6-1a9c-4985-ad15-516061b3d24f`
- **source:** onboarding
- **slug:** `b-b-da-nonna-carla-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via Vittorio Emanuele III, 11, 15021 Sanico AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-nonna-carla-alfiano-natta
- **sito:** http://www.danonnacarla.it/
- **Google Maps:** https://maps.google.com/?cid=12264604840922996071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-nonna-carla-alfiano-natta.it.html

### 25. B&B I Mandorli
- **id:** `c195baea-9a2d-4bc5-a0b5-7e38a757b3a6`
- **source:** onboarding
- **slug:** `b-b-i-mandorli-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via Troglio, 1/3, 15021 Cardona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-mandorli-alfiano-natta
- **sito:** http://www.imandorli.it/
- **Google Maps:** https://maps.google.com/?cid=2865289453401618784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-mandorli-alfiano-natta.it.html

### 26. B&B Julia
- **id:** `46255245-1672-4739-9f90-f6485d117c60`
- **source:** onboarding
- **slug:** `b-b-julia-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via Santo Spirito, 12, 15021 Cardona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-julia-alfiano-natta
- **sito:** https://benbjulia.com/
- **Google Maps:** https://maps.google.com/?cid=4691713121772690669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-julia-alfiano-natta.it.html

### 27. B&B The Wine Room - MATUNEI
- **id:** `f5475862-c82b-4688-8998-3191d09cc567`
- **source:** onboarding
- **slug:** `b-b-the-wine-room-matunei-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via Umberto I, 12, 15021 Cardona AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-the-wine-room-matunei-alfiano-natta
- **sito:** http://www.matunei.it/bed-and-breakfast
- **Google Maps:** https://maps.google.com/?cid=6530597451256434995&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-the-wine-room-matunei-alfiano-natta.it.html

### 28. Casa Rovelli
- **id:** `c45bed05-1da6-4a51-a78b-f94442e5a510`
- **source:** onboarding
- **slug:** `casa-rovelli-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via S. Pietro, 15, 15021 Sanico AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-rovelli-alfiano-natta
- **sito:** http://www.casarovelli.com/
- **Google Maps:** https://maps.google.com/?cid=9591722228713277764&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-rovelli-alfiano-natta.it.html

### 29. Cascina Vicentini
- **id:** `65c7f91e-11d3-4841-b23c-3648bf1aff96`
- **source:** onboarding
- **slug:** `cascina-vicentini-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** Via S. Pietro, 23, 15021 Sanico AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-vicentini-alfiano-natta
- **sito:** https://www.cascinavicentini.it/
- **Google Maps:** https://maps.google.com/?cid=17688202020003601782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-vicentini-alfiano-natta.it.html

### 30. Castello di Razzano - Relais, Ristorante, Museo e Cantina
- **id:** `83820bfd-3478-4988-aa11-63747f661e7a`
- **source:** onboarding
- **slug:** `castello-di-razzano-relais-ristorante-museo-e-ca-alfiano-natta`
- **città:** Alfiano Natta
- **indirizzo:** strada gessi, 2, 15021 Alfiano Natta AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-razzano-relais-ristorante-museo-e-ca-alfiano-natta
- **sito:** https://www.castellodirazzano.it/
- **Google Maps:** https://maps.google.com/?cid=1904704639866495243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-razzano-relais-ristorante-museo-e-ca-alfiano-natta.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

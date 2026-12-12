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

## Batch 654 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Terra del sole b&b a Vittoria
- **id:** `254a76c8-c905-49b5-916c-dd1d1445eddb`
- **source:** onboarding
- **slug:** `terra-del-sole-b-b-a-vittoria-vittoria`
- **città:** Vittoria
- **indirizzo:** Via Bologna, 204, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terra-del-sole-b-b-a-vittoria-vittoria
- **sito:** http://bbterradelsole.it/
- **Google Maps:** https://maps.google.com/?cid=9130167030043615940&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terra-del-sole-b-b-a-vittoria-vittoria.it.html

### 2. Vittoria Colonna
- **id:** `537adcb0-b8d9-460f-8e9f-1be86025ad30`
- **source:** onboarding
- **slug:** `vittoria-colonna-vittoria`
- **città:** Vittoria
- **indirizzo:** Via Magenta, 419, 97019 Vittoria RG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vittoria-colonna-vittoria
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14739808965303874592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vittoria-colonna-vittoria.it.html

### 3. Agriturismo Il Bosco
- **id:** `abce192f-5cf5-4f8f-8678-c6b11572c0f1`
- **source:** onboarding
- **slug:** `agriturismo-il-bosco-vittorio-veneto`
- **città:** Vittorio Veneto
- **indirizzo:** Via Maren, 7, 31029 Vittorio Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-bosco-vittorio-veneto
- **sito:** http://www.agriturismoilbosco.com/
- **Google Maps:** https://maps.google.com/?cid=14833617636554784770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-bosco-vittorio-veneto.it.html

### 4. B&B DolcePosada -Vittorio Veneto - Via Sant'Andrea 25
- **id:** `a6f6a12a-5afe-4b97-8388-6d72d4bf39dc`
- **source:** onboarding
- **slug:** `b-b-dolceposada-vittorio-veneto-via-sant-andrea-caneva`
- **città:** Vittorio Veneto
- **indirizzo:** Via Sant'Andrea, 25, 31029 Vittorio Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dolceposada-vittorio-veneto-via-sant-andrea-caneva
- **sito:** http://www.dolceposadabb.com/
- **Google Maps:** https://maps.google.com/?cid=2666334761934607862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dolceposada-vittorio-veneto-via-sant-andrea-caneva.it.html

### 5. Da Caterina
- **id:** `44021657-4828-433d-a257-ddce9b7cf36c`
- **source:** onboarding
- **slug:** `da-caterina-vittorio-veneto`
- **città:** Vittorio Veneto
- **indirizzo:** Via A. Parravicini, 14, 31029 Vittorio Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-caterina-vittorio-veneto
- **sito:** https://da-caterina.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=9834503910261236792&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-caterina-vittorio-veneto.it.html

### 6. Hotel Le Macine
- **id:** `d6196946-4c0a-45c1-a810-f1994e28042f`
- **source:** onboarding
- **slug:** `hotel-le-macine-vittorio-veneto`
- **città:** Vittorio Veneto
- **indirizzo:** Via Lino Carlo del Favero, 19, 31029 Vittorio Veneto TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-macine-vittorio-veneto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13027064791041234234&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-macine-vittorio-veneto.it.html

### 7. B&B Il Minotauro
- **id:** `7da887c0-b0c0-4ee4-84ce-3a4ad685169e`
- **source:** onboarding
- **slug:** `b-b-il-minotauro-vittorito`
- **città:** Vittorito
- **indirizzo:** Via Ricasso, 75, 67030 Vittorito AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-minotauro-vittorito
- **sito:** https://bed-and-breakfast-il-minotauro.vederelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=15472005319473660659&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-minotauro-vittorito.it.html

### 8. Agriturismo Cascina Resta
- **id:** `fd9d7bba-6392-40bf-94ac-5e4588c745e1`
- **source:** onboarding
- **slug:** `agriturismo-cascina-resta-vittuone`
- **città:** Vittuone
- **indirizzo:** Cascina Resta, 1, 20010 Vittuone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-resta-vittuone
- **sito:** http://www.cascinaresta.com/
- **Google Maps:** https://maps.google.com/?cid=4993805597278304236&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-resta-vittuone.it.html

### 9. B&B Cascina delle mele
- **id:** `6e575f1e-64ff-47bf-b7f6-1d319020088f`
- **source:** onboarding
- **slug:** `b-b-cascina-delle-mele-vittuone`
- **città:** Vittuone
- **indirizzo:** Via Cascina S. Antonio, 1, 20009 Vittuone MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-delle-mele-vittuone
- **sito:** https://cascinadellemele.it/
- **Google Maps:** https://maps.google.com/?cid=17999418563419757437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-delle-mele-vittuone.it.html

### 10. B&B Camposauro
- **id:** `c8ea4ebb-dba9-42e5-b036-94b9787bb0fc`
- **source:** onboarding
- **slug:** `b-b-camposauro-vitulano`
- **città:** Vitulano
- **indirizzo:** Via Santa Croce, 82038 Vitulano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-camposauro-vitulano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4523128565520589493&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-camposauro-vitulano.it.html

### 11. Borgo San Pietro
- **id:** `1f4177d0-a498-42be-ac24-6da137a2892c`
- **source:** onboarding
- **slug:** `borgo-san-pietro-vitulano`
- **città:** Vitulano
- **indirizzo:** Viale San Pietro, 82, 82038 Vitulano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-san-pietro-vitulano
- **sito:** https://www.borgosanpietro.eu/
- **Google Maps:** https://maps.google.com/?cid=15391979466378792267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-san-pietro-vitulano.it.html

### 12. La Terrazza di Loreto Affittacamere
- **id:** `f288bc87-1cb9-4bcc-afda-51175db305e8`
- **source:** onboarding
- **slug:** `la-terrazza-di-loreto-affittacamere-vitulano`
- **città:** Vitulano
- **indirizzo:** C.da Loreto, 82038 Vitulano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-terrazza-di-loreto-affittacamere-vitulano
- **sito:** https://la-terrazza-di-loreto-affittacamere.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=4405106063658285255&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-terrazza-di-loreto-affittacamere-vitulano.it.html

### 13. b&b il cavajuolo
- **id:** `fc91b0cc-ead2-40bb-8d7a-d5847afb973a`
- **source:** onboarding
- **slug:** `b-b-il-cavajuolo-vitulazio`
- **città:** Vitulazio
- **indirizzo:** Via Roma, 81041 Vitulazio CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cavajuolo-vitulazio
- **sito:** https://irenelovestotravel.eu/casa-ldm-italy
- **Google Maps:** https://maps.google.com/?cid=11667443269430888293&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cavajuolo-vitulazio.it.html

### 14. B&B Il Vicoletto (Vitulazio)
- **id:** `dcc4a1ca-2269-4fcd-a97b-b02315edfa52`
- **source:** onboarding
- **slug:** `b-b-il-vicoletto-vitulazio-vitulazio`
- **città:** Vitulazio
- **indirizzo:** Via Roma, 17, vico novara, 1, 81041 Vitulazio CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vicoletto-vitulazio-vitulazio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11924844231384980071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vicoletto-vitulazio-vitulazio.it.html

### 15. Gelindo dei Magredi
- **id:** `14313c09-cbe3-4338-a303-a868fcad0705`
- **source:** onboarding
- **slug:** `gelindo-dei-magredi-vivaro`
- **città:** Vivaro
- **indirizzo:** 33099 Vivaro PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gelindo-dei-magredi-vivaro
- **sito:** http://www.gelindo.it/
- **Google Maps:** https://maps.google.com/?cid=2830646308515679536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gelindo-dei-magredi-vivaro.it.html

### 16. B&B Bouganville
- **id:** `866cbb95-47b0-45f0-9925-0c1348a8e20a`
- **source:** onboarding
- **slug:** `b-b-bouganville-alice-castello`
- **città:** Viverone
- **indirizzo:** Via al Castello, 2, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bouganville-alice-castello
- **sito:** http://www.bouganville-viverone.it/
- **Google Maps:** https://maps.google.com/?cid=13610714901899086805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bouganville-alice-castello.it.html

### 17. B&B lalanternadiviverone
- **id:** `e634f004-9a06-4a82-bd90-2b636d66b071`
- **source:** onboarding
- **slug:** `b-b-lalanternadiviverone-alice-castello`
- **città:** Viverone
- **indirizzo:** Via Tizzani, 23, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-lalanternadiviverone-alice-castello
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2122787351821260137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-lalanternadiviverone-alice-castello.it.html

### 18. Casa Ena
- **id:** `228e808f-f4f4-48ce-9cb9-ca89d2d5d722`
- **source:** hotel
- **slug:** `casa-ena-albiano-d-ivrea`
- **città:** Viverone
- **indirizzo:** Località Comuna 4, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-ena-albiano-d-ivrea
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16581703811089922747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-ena-albiano-d-ivrea.it.html

### 19. Hotel Ristorante & Pizzeria Lido Viverone
- **id:** `acf6e903-595e-4e9e-9f99-75b8eea48c2d`
- **source:** onboarding
- **slug:** `hotel-ristorante-pizzeria-lido-viverone-borgo-d-ale`
- **città:** Viverone
- **indirizzo:** Viale Lido Maggiore G. Arturo Croce, 28, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-pizzeria-lido-viverone-borgo-d-ale
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16734959562684812525&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-pizzeria-lido-viverone-borgo-d-ale.it.html

### 20. Hotel Royal
- **id:** `a1c36670-37b1-4829-bbfc-cce79d689b87`
- **source:** onboarding
- **slug:** `hotel-royal-bianz`
- **città:** Viverone
- **indirizzo:** Via Al Lago, 19, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-royal-bianz
- **sito:** http://www.hotelroyal.org/
- **Google Maps:** https://maps.google.com/?cid=11153055911249939374&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-royal-bianz.it.html

### 21. THE LAKE HOUSE
- **id:** `80278242-c7ed-4796-8d6e-fd405ee3ed95`
- **source:** onboarding
- **slug:** `the-lake-house-alice-castello`
- **città:** Viverone
- **indirizzo:** Strada per Masseria Veneria,12, 13886 Viverone BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-lake-house-alice-castello
- **sito:** http://www.thelakehouse-viverone.it/
- **Google Maps:** https://maps.google.com/?cid=14807941464977470026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-lake-house-alice-castello.it.html

### 22. Agriturismo A'Cunziria
- **id:** `c12239c5-d8f4-497e-bf66-0995b729a342`
- **source:** onboarding
- **slug:** `agriturismo-a-cunziria-buccheri`
- **città:** Vizzini
- **indirizzo:** Contrada, Via Masera, 95049 Vizzini CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-a-cunziria-buccheri
- **sito:** https://www.cunziria.com/
- **Google Maps:** https://maps.google.com/?cid=12153845316223875823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-a-cunziria-buccheri.it.html

### 23. Castello Camemi
- **id:** `a0a27e19-5e26-47c1-ab53-58d83a2f7bd8`
- **source:** onboarding
- **slug:** `castello-camemi-francofonte`
- **città:** Vizzini
- **indirizzo:** Contrada Camemi, 95049 Vizzini CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-camemi-francofonte
- **sito:** http://www.castellocamemi.com/
- **Google Maps:** https://maps.google.com/?cid=16401504097916965854&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-camemi-francofonte.it.html

### 24. Dolce Dormire Miniappartamento
- **id:** `63c6c05a-7244-4d30-b947-2510261c460e`
- **source:** onboarding
- **slug:** `dolce-dormire-miniappartamento-francofonte`
- **città:** Vizzini
- **indirizzo:** Viale Margherita, 74, 95049 Vizzini CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dolce-dormire-miniappartamento-francofonte
- **sito:** https://dolce-dormire.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=566903183439251928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dolce-dormire-miniappartamento-francofonte.it.html

### 25. Furrìa - bed & breakfast
- **id:** `c37c8806-205d-4bc9-a546-9beca59f1b39`
- **source:** onboarding
- **slug:** `furria-bed-breakfast-francofonte`
- **città:** Vizzini
- **indirizzo:** Vizzini Scalo, 95049 Vizzini CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/furria-bed-breakfast-francofonte
- **sito:** https://furrìa.it/
- **Google Maps:** https://maps.google.com/?cid=16484634944811425421&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/furria-bed-breakfast-francofonte.it.html

### 26. Agriturismo "Ai Colli"
- **id:** `9f4007c5-ac2e-4609-91fd-f8b8e806fcf4`
- **source:** onboarding
- **slug:** `agriturismo-ai-colli-vo`
- **città:** Vo'
- **indirizzo:** Via Roda, 1515, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ai-colli-vo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1957468769886845350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ai-colli-vo.it.html

### 27. Agriturismo Bacco e Arianna
- **id:** `6e6ed8f7-fc29-4818-8a2d-236898a787b2`
- **source:** onboarding
- **slug:** `agriturismo-bacco-e-arianna-vo`
- **città:** Vo'
- **indirizzo:** Via Ca' Sceriman, 784, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bacco-e-arianna-vo
- **sito:** http://www.baccoearianna.com/
- **Google Maps:** https://maps.google.com/?cid=13017045644732397731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bacco-e-arianna-vo.it.html

### 28. Agriturismo Il Castagneto - Appartamenti
- **id:** `e00ced99-7ad4-44da-b3f9-b45cb915f621`
- **source:** onboarding
- **slug:** `agriturismo-il-castagneto-appartamenti-vo`
- **città:** Vo'
- **indirizzo:** Via Bagnara Alta, 1537, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-castagneto-appartamenti-vo
- **sito:** http://www.agriturismoilcastagneto.it/
- **Google Maps:** https://maps.google.com/?cid=2403649332916066245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-castagneto-appartamenti-vo.it.html

### 29. Agriturismo Il Feudo
- **id:** `c47799b7-53ce-4358-8af5-4cd97fc4fc47`
- **source:** onboarding
- **slug:** `agriturismo-il-feudo-vo`
- **città:** Vo'
- **indirizzo:** Via Monte Versa, 1008, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-feudo-vo
- **sito:** http://www.il-feudo.it/
- **Google Maps:** https://maps.google.com/?cid=13279268262981723666&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-feudo-vo.it.html

### 30. Azienda agricola "La Roccia" di Martini Massimiliano
- **id:** `f34adb35-4b17-43a4-aeee-afef72ad485a`
- **source:** onboarding
- **slug:** `azienda-agricola-la-roccia-di-martini-massimilia-vo`
- **città:** Vo'
- **indirizzo:** Via Bagnara Alta, 1253, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-la-roccia-di-martini-massimilia-vo
- **sito:** http://www.agriturismolaroccia.it/
- **Google Maps:** https://maps.google.com/?cid=12029611779167995734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-la-roccia-di-martini-massimilia-vo.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

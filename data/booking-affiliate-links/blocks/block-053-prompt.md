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

## Batch 053 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Bertusi
- **id:** `870be917-8f52-488b-877d-c0a721289a2b`
- **source:** onboarding
- **slug:** `hotel-bertusi-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Mazzini, 105, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bertusi-alto-reno-terme
- **sito:** http://www.hotelbertusi.it/
- **Google Maps:** https://maps.google.com/?cid=11183056108562868449&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bertusi-alto-reno-terme.it.html

### 2. Hotel Capriolo
- **id:** `44453d53-d351-4152-b8fa-6884375e7124`
- **source:** onboarding
- **slug:** `hotel-capriolo-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Piazza XXVII Settembre, 14, 40042 Vidiciatico BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-capriolo-alto-reno-terme
- **sito:** https://www.hotelcapriolo.it/
- **Google Maps:** https://maps.google.com/?cid=12676388117512834815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-capriolo-alto-reno-terme.it.html

### 3. Hotel Delle Acque & Natural Spa
- **id:** `a7fc6bdd-e0ca-4e77-92fd-4b14392bb9e6`
- **source:** onboarding
- **slug:** `hotel-delle-acque-natural-spa-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Roma, 9, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-delle-acque-natural-spa-alto-reno-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18311573850360833630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-delle-acque-natural-spa-alto-reno-terme.it.html

### 4. Hotel Helvetia Thermal SPA
- **id:** `f5f01014-7167-4c96-b313-8a25731691b9`
- **source:** onboarding
- **slug:** `hotel-helvetia-thermal-spa-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Piazza Vittorio Veneto, 11, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-helvetia-thermal-spa-alto-reno-terme
- **sito:** https://www.helvetiabenessere.it/?utm_source=gbp&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=9319535331387275471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-helvetia-thermal-spa-alto-reno-terme.it.html

### 5. Hotel Italia
- **id:** `58ef96df-2e06-4fda-a777-0437b6072b80`
- **source:** onboarding
- **slug:** `hotel-italia-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Piazza della Libertà, 2, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-italia-alto-reno-terme
- **sito:** https://porrettahotelitalia.it/
- **Google Maps:** https://maps.google.com/?cid=13822580790947430031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-italia-alto-reno-terme.it.html

### 6. Hotel Montegrande
- **id:** `0fc97967-a847-43df-9977-bc00531df8d5`
- **source:** onboarding
- **slug:** `hotel-montegrande-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Guglielmo Marconi 27 Frazione Vidiciatico, 40042 Comune di, BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-montegrande-alto-reno-terme
- **sito:** https://hotelmontegrande.it/
- **Google Maps:** https://maps.google.com/?cid=547483326832625298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-montegrande-alto-reno-terme.it.html

### 7. Hotel Roma
- **id:** `0dc6a0f8-93d0-420b-8550-13146db7cdce`
- **source:** onboarding
- **slug:** `hotel-roma-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Piazza Vittorio Veneto, 4, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-roma-alto-reno-terme
- **sito:** http://www.hotelromaporretta.com/
- **Google Maps:** https://maps.google.com/?cid=8557982229708208441&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-roma-alto-reno-terme.it.html

### 8. Hotel Santoli
- **id:** `f61852f0-501c-4852-97ff-0ed9f159fca4`
- **source:** onboarding
- **slug:** `hotel-santoli-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Roma, 3, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santoli-alto-reno-terme
- **sito:** https://www.hotelsantoli.com/
- **Google Maps:** https://maps.google.com/?cid=4293578549540808089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santoli-alto-reno-terme.it.html

### 9. L'OCA GIULIVA RELAIS
- **id:** `c7561f79-1726-4b93-a039-6033258c6a73`
- **source:** onboarding
- **slug:** `l-oca-giuliva-relais-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** via serra, 474, 40041 Masonte BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oca-giuliva-relais-alto-reno-terme
- **sito:** http://www.ocagiulivarelais.it/
- **Google Maps:** https://maps.google.com/?cid=6621375157593198145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oca-giuliva-relais-alto-reno-terme.it.html

### 10. Locanda del Sole
- **id:** `113c7b60-04eb-4ebc-bd2f-e3e26a3cd8c4`
- **source:** onboarding
- **slug:** `locanda-del-sole-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Piazza Spuntiglia, 1-2-3, 41055 Maserno MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-sole-alto-reno-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4926178345861456733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-sole-alto-reno-terme.it.html

### 11. Room & Breakfast Della Torre
- **id:** `3aba9dc6-3f0a-4b3c-b5cc-7f2581d97401`
- **source:** onboarding
- **slug:** `room-breakfast-della-torre-alto-reno-terme`
- **città:** Alto Reno Terme
- **indirizzo:** Via Mazzini, 30, 40046 Porretta Terme BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/room-breakfast-della-torre-alto-reno-terme
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11087208339945182488&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/room-breakfast-della-torre-alto-reno-terme.it.html

### 12. Affittacamere Tagliaferro
- **id:** `c9da09ff-bd43-4eb6-878f-0d1a42d0c1e6`
- **source:** onboarding
- **slug:** `affittacamere-tagliaferro-alto-sermenza`
- **città:** Alto Sermenza
- **indirizzo:** SP10, 3, 13029 Rima VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-tagliaferro-alto-sermenza
- **sito:** http://www.tagliaferrocamere.it/
- **Google Maps:** https://maps.google.com/?cid=5498174151155170286&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-tagliaferro-alto-sermenza.it.html

### 13. B&B Maria Luisa
- **id:** `01567b11-5a57-4067-ac63-d7b7c87fa59a`
- **source:** onboarding
- **slug:** `b-b-maria-luisa-alto-sermenza`
- **città:** Alto Sermenza
- **indirizzo:** Via Centro, 11, 13029 Rimasco VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maria-luisa-alto-sermenza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4772654544972783358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maria-luisa-alto-sermenza.it.html

### 14. Casa Bastucchi
- **id:** `90c9fb68-f59b-40ef-b604-a01941fdd495`
- **source:** onboarding
- **slug:** `casa-bastucchi-alto-sermenza`
- **città:** Alto Sermenza
- **indirizzo:** Loc. Rima, 11, 13029 Alto Sermenza VC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-bastucchi-alto-sermenza
- **sito:** http://www.casabastucchi.it/
- **Google Maps:** https://maps.google.com/?cid=15779244813803746838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-bastucchi-alto-sermenza.it.html

### 15. Agriturismo L'Antico Casale
- **id:** `2173f9e7-526b-4099-aca4-d3d90def1f68`
- **source:** onboarding
- **slug:** `agriturismo-l-antico-casale-altomonte`
- **città:** Altomonte
- **indirizzo:** c/da S. Anna, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antico-casale-altomonte
- **sito:** https://wa.me/393715298984
- **Google Maps:** https://maps.google.com/?cid=3820342746707333281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antico-casale-altomonte.it.html

### 16. B&B ANTICA BALBIA
- **id:** `cddca4bd-bb55-4e2a-ae84-324f36590002`
- **source:** onboarding
- **slug:** `b-b-antica-balbia-altomonte`
- **città:** Altomonte
- **indirizzo:** Via Paladino, 10, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-antica-balbia-altomonte
- **sito:** http://guestcheckin.eu/bnb-antica-balbia-altomonte
- **Google Maps:** https://maps.google.com/?cid=5003132215245810301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-antica-balbia-altomonte.it.html

### 17. B&B La casa nella prateria
- **id:** `2ae57afe-f635-4188-8bdd-571f075f9270`
- **source:** onboarding
- **slug:** `b-b-la-casa-nella-prateria-altomonte`
- **città:** Altomonte
- **indirizzo:** Contrada Pantaleo, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-nella-prateria-altomonte
- **sito:** https://ronlovestotravel.com/la-casa-nella-prateria-italy
- **Google Maps:** https://maps.google.com/?cid=10763069855316884382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-nella-prateria-altomonte.it.html

### 18. B&B Palazzo Pancaro
- **id:** `5233baed-7f0d-4cee-8c72-e06019ff2bea`
- **source:** onboarding
- **slug:** `b-b-palazzo-pancaro-altomonte`
- **città:** Altomonte
- **indirizzo:** 87042 Altomonte CS, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-palazzo-pancaro-altomonte
- **sito:** https://guestcheckin.eu/bnb-palazzo-pancaro-altomonte
- **Google Maps:** https://maps.google.com/?cid=6762843681849400316&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-palazzo-pancaro-altomonte.it.html

### 19. Castello Di Altomonte Ristorante Albergo
- **id:** `10effbeb-0669-4609-821c-d3a769795806`
- **source:** onboarding
- **slug:** `castello-di-altomonte-ristorante-albergo-altomonte`
- **città:** Altomonte
- **indirizzo:** Piazza Castello, 6, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-altomonte-ristorante-albergo-altomonte
- **sito:** http://www.castellodialtomonte.it/
- **Google Maps:** https://maps.google.com/?cid=17665518018316701507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-altomonte-ristorante-albergo-altomonte.it.html

### 20. D'Ambra
- **id:** `e3858bab-eca4-45fb-af2e-cd0fd56a7dcf`
- **source:** onboarding
- **slug:** `d-ambra-altomonte`
- **città:** Altomonte
- **indirizzo:** Via Dalla Chiesa Carlo Alberto, 1, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/d-ambra-altomonte
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7825039422203234196&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/d-ambra-altomonte.it.html

### 21. Hotel Food & Drink
- **id:** `07ee3329-e824-432c-b276-1f9e0cee0824`
- **source:** onboarding
- **slug:** `hotel-food-drink-altomonte`
- **città:** Altomonte
- **indirizzo:** Via Aldo Moro, 14, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-food-drink-altomonte
- **sito:** https://www.hotelfood-drink.it/
- **Google Maps:** https://maps.google.com/?cid=6445275742560154294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-food-drink-altomonte.it.html

### 22. Ostelli Vento del sud
- **id:** `13d783da-4869-48bb-96cd-7c39f9969bbe`
- **source:** onboarding
- **slug:** `ostelli-vento-del-sud-altomonte`
- **città:** Altomonte
- **indirizzo:** Via San Giacomo, 9, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostelli-vento-del-sud-altomonte
- **sito:** https://bnbplaceit.cyou/ostellivenihj13
- **Google Maps:** https://maps.google.com/?cid=16424608976281807140&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostelli-vento-del-sud-altomonte.it.html

### 23. Ristorante Hotel Barbieri
- **id:** `e0b8a0bf-79d9-41df-bd7c-3a2d61ab6892`
- **source:** onboarding
- **slug:** `ristorante-hotel-barbieri-altomonte`
- **città:** Altomonte
- **indirizzo:** Via Italo Barbieri, 30, 87042 Altomonte CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-barbieri-altomonte
- **sito:** http://www.famigliabarbieri.net/
- **Google Maps:** https://maps.google.com/?cid=13290615758355809870&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-barbieri-altomonte.it.html

### 24. Agriturismo Tenute Di Badia
- **id:** `b5647430-2c2d-4a4e-9f2c-c44c1db7c4d2`
- **source:** onboarding
- **slug:** `agriturismo-tenute-di-badia-altopascio`
- **città:** Altopascio
- **indirizzo:** località Fattoria 10, Badia Pozzeveri, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenute-di-badia-altopascio
- **sito:** http://www.tenutedibadia.it/
- **Google Maps:** https://maps.google.com/?cid=1637661443646048991&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenute-di-badia-altopascio.it.html

### 25. B&B La Ginestra
- **id:** `42126a0a-f218-4ec1-ad93-3de9db591d71`
- **source:** onboarding
- **slug:** `b-b-la-ginestra-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Ponticelli, 185, 56022 Orentano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-ginestra-altopascio
- **sito:** http://laginestra-orentano.com.es/
- **Google Maps:** https://maps.google.com/?cid=7434754209967435569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-ginestra-altopascio.it.html

### 26. B&b mansarda sulla francigena
- **id:** `fcf5d725-f18e-4cf8-835d-c478d5988fa4`
- **source:** onboarding
- **slug:** `b-b-mansarda-sulla-francigena-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Romana, 22, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mansarda-sulla-francigena-altopascio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15613103102615953320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mansarda-sulla-francigena-altopascio.it.html

### 27. Hotel Cavalieri Del Tau
- **id:** `d62f0865-ceb8-4299-8f09-ba5a122eab56`
- **source:** onboarding
- **slug:** `hotel-cavalieri-del-tau-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Gavinana, 56, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cavalieri-del-tau-altopascio
- **sito:** http://www.cavalierideltau.it/
- **Google Maps:** https://maps.google.com/?cid=14156250366678509985&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cavalieri-del-tau-altopascio.it.html

### 28. Hotel Le Cerbaie 3 Stelle Superior
- **id:** `508a3700-b210-49cd-8ed9-ae160107ed46`
- **source:** onboarding
- **slug:** `hotel-le-cerbaie-3-stelle-superior-altopascio`
- **città:** Altopascio
- **indirizzo:** Via della Sibolla, 15, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-le-cerbaie-3-stelle-superior-altopascio
- **sito:** https://www.hotelcerbaiealtopascio.com/
- **Google Maps:** https://maps.google.com/?cid=1975607375509477477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-le-cerbaie-3-stelle-superior-altopascio.it.html

### 29. Hotel One
- **id:** `cf08933c-f3f0-4cd6-80db-e68f7a76d0ee`
- **source:** onboarding
- **slug:** `hotel-one-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Roma, 86, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-one-altopascio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=280046407906713863&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-one-altopascio.it.html

### 30. Hotel Paola
- **id:** `48518f41-ad73-4d5a-aa73-93519bcf652b`
- **source:** onboarding
- **slug:** `hotel-paola-altopascio`
- **città:** Altopascio
- **indirizzo:** Via Francesca Romea, 24, 55011 Altopascio LU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paola-altopascio
- **sito:** http://www.hotelpaolalucca.it/
- **Google Maps:** https://maps.google.com/?cid=14343966926994949298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paola-altopascio.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

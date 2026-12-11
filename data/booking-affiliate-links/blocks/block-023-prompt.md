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

## Batch 023 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. VILLA MARIS
- **id:** `f5c6b348-647c-4baf-96aa-97b69f79045e`
- **source:** onboarding
- **slug:** `villa-maris-agropoli`
- **città:** Agropoli
- **indirizzo:** Via Garofalo, 15, 84043 Agropoli SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-maris-agropoli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6899770505258174842&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-maris-agropoli.it.html

### 2. Agriturismo L'Antigo Granaro
- **id:** `95883b3a-ea59-4219-8a2c-5820d06d9282`
- **source:** onboarding
- **slug:** `agriturismo-l-antigo-granaro-agugliano`
- **città:** Agugliano
- **indirizzo:** Contrada San Luigi, 108, 60131 Gallignano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-antigo-granaro-agugliano
- **sito:** http://www.camereantigogranaro.com/
- **Google Maps:** https://maps.google.com/?cid=10037293047054137960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-antigo-granaro-agugliano.it.html

### 3. Albergo Ristorante Al Belvedere
- **id:** `e696c8bb-457e-4753-ab22-716a83a28819`
- **source:** onboarding
- **slug:** `albergo-ristorante-al-belvedere-agugliano`
- **città:** Agugliano
- **indirizzo:** Piazza Vittorio Emanuele II, 3, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-al-belvedere-agugliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10159516596379908186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-al-belvedere-agugliano.it.html

### 4. B&B "Sole e Luna"- Parcheggio recintato - A14 Ancona Nord
- **id:** `5412ae86-3678-4c1b-badd-41bf40e397a5`
- **source:** onboarding
- **slug:** `b-b-sole-e-luna-parcheggio-recintato-a14-ancona-agugliano`
- **città:** Agugliano
- **indirizzo:** Contrada Colonne, 12, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sole-e-luna-parcheggio-recintato-a14-ancona-agugliano
- **sito:** https://beb.it/solelunaagugliano
- **Google Maps:** https://maps.google.com/?cid=5879925615816176614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sole-e-luna-parcheggio-recintato-a14-ancona-agugliano.it.html

### 5. B&B Sotto la Luna
- **id:** `0ec8494d-545c-4d2b-acf0-8ca61fa74287`
- **source:** onboarding
- **slug:** `b-b-sotto-la-luna-agugliano`
- **città:** Agugliano
- **indirizzo:** Contrada Frasca, 5a, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sotto-la-luna-agugliano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5528797341493163142&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sotto-la-luna-agugliano.it.html

### 6. CASA VACANZE ANTICO CASALE ANCONA
- **id:** `6945ff43-7562-4fe5-b839-2f990ba8520f`
- **source:** onboarding
- **slug:** `casa-vacanze-antico-casale-ancona-agugliano`
- **città:** Agugliano
- **indirizzo:** Strada di Paglialonga, 3, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-antico-casale-ancona-agugliano
- **sito:** https://www.anticocasalevacanzeancona.it/
- **Google Maps:** https://maps.google.com/?cid=866456849355875592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-antico-casale-ancona-agugliano.it.html

### 7. Country House La Cilicchia
- **id:** `9f72665a-4abf-4795-bce7-dcefa36188ac`
- **source:** onboarding
- **slug:** `country-house-la-cilicchia-agugliano`
- **città:** Agugliano
- **indirizzo:** Contrada Colonne, 8, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-la-cilicchia-agugliano
- **sito:** https://airbnbit.cyou/country-cilicchia-78bibi
- **Google Maps:** https://maps.google.com/?cid=17889178083681161362&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-la-cilicchia-agugliano.it.html

### 8. LA GRADINA B&B
- **id:** `bdc29501-af66-47ba-8d64-13b1d7635cdc`
- **source:** onboarding
- **slug:** `la-gradina-b-b-agugliano`
- **città:** Agugliano
- **indirizzo:** Via Chiusa, 20, 60027 Aspio Terme AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gradina-b-b-agugliano
- **sito:** http://www.lagradina.it/
- **Google Maps:** https://maps.google.com/?cid=2527719601976592483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gradina-b-b-agugliano.it.html

### 9. La vite sul tetto
- **id:** `1e36c7d0-6cf5-46c6-b4c5-2622e41a7711`
- **source:** onboarding
- **slug:** `la-vite-sul-tetto-agugliano`
- **città:** Agugliano
- **indirizzo:** Borgo Ruffini, 60020 Agugliano AN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-vite-sul-tetto-agugliano
- **sito:** https://www.facebook.com/Lavitesultetto
- **Google Maps:** https://maps.google.com/?cid=9973607506004782930&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-vite-sul-tetto-agugliano.it.html

### 10. B&B LA MARTINA
- **id:** `a9f58a3a-fb48-40ab-b751-a5cf0afbde53`
- **source:** onboarding
- **slug:** `b-b-la-martina-agugliaro`
- **città:** Agugliaro
- **indirizzo:** CIN:IT024001C1GMBRELKV, Via Madona Monte Berico, 1, 36020 Agugliaro VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-martina-agugliaro
- **sito:** http://bedandbreakfast-lamartina.com/
- **Google Maps:** https://maps.google.com/?cid=5960794259663071380&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-martina-agugliaro.it.html

### 11. b&b-kiwi
- **id:** `a8066769-d24e-48a6-afb5-6745ad424d47`
- **source:** onboarding
- **slug:** `b-b-kiwi-agugliaro`
- **città:** Agugliaro
- **indirizzo:** Via Ponte Alto, 2, 36020 Agugliaro VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-kiwi-agugliaro
- **sito:** http://www.bb-kiwi.it/
- **Google Maps:** https://maps.google.com/?cid=10631158887749653597&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-kiwi-agugliaro.it.html

### 12. Hotel Aqua Crua
- **id:** `ed5791fb-120a-474f-bcbf-84e4df40ce4b`
- **source:** onboarding
- **slug:** `hotel-aqua-crua-agugliaro`
- **città:** Agugliaro
- **indirizzo:** P.za Calcalusso, 11/B, 36048 Barbarano Vicentino VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aqua-crua-agugliaro
- **sito:** http://www.hotelaquacrua.it/
- **Google Maps:** https://maps.google.com/?cid=2293776754402410342&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aqua-crua-agugliaro.it.html

### 13. Locanda di Cornoleda
- **id:** `0d11d7f9-aa64-45a8-890d-5009237711a9`
- **source:** onboarding
- **slug:** `locanda-di-cornoleda-agugliaro`
- **città:** Agugliaro
- **indirizzo:** Via Cornoleda, 30, 35030 Cornoleda PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-di-cornoleda-agugliaro
- **sito:** https://www.locandadicornoleda.it/
- **Google Maps:** https://maps.google.com/?cid=10487514445072456382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-di-cornoleda-agugliaro.it.html

### 14. Agriturismo Sa Tanchitta
- **id:** `44ed9dd1-dc7b-4fc5-a3b7-0ecb73a91ad5`
- **source:** onboarding
- **slug:** `agriturismo-sa-tanchitta-aidomaggiore`
- **città:** Aidomaggiore
- **indirizzo:** 09080 Ula Tirso OR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-sa-tanchitta-aidomaggiore
- **sito:** https://www.satanchitta.it/
- **Google Maps:** https://maps.google.com/?cid=17690483492242538185&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-sa-tanchitta-aidomaggiore.it.html

### 15. Hotel l'anfora
- **id:** `27f7b461-8695-45ce-a09d-1a981bc87641`
- **source:** onboarding
- **slug:** `hotel-l-anfora-aidomaggiore`
- **città:** Aidomaggiore
- **indirizzo:** Area di servizio sulla 131, km 103 Tramatza OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-l-anfora-aidomaggiore
- **sito:** https://www.anforahoteloristano.com/
- **Google Maps:** https://maps.google.com/?cid=15286785939626521878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-l-anfora-aidomaggiore.it.html

### 16. Agriturismo Il Drago
- **id:** `d2161d7e-2b94-441c-a223-51a35a651c0a`
- **source:** onboarding
- **slug:** `agriturismo-il-drago-aidone`
- **città:** Aidone
- **indirizzo:** Contrada Dragofosso, 94010 Aidone EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-drago-aidone
- **sito:** http://www.agriturismodrago.com/
- **Google Maps:** https://maps.google.com/?cid=3510341301113973040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-drago-aidone.it.html

### 17. Agriturismo il drago p.zza Armerina
- **id:** `7091a8b1-b50f-4d05-99ae-3e19acaecb7a`
- **source:** onboarding
- **slug:** `agriturismo-il-drago-p-zza-armerina-aidone`
- **città:** Aidone
- **indirizzo:** Unnamed Road, 94010, 94010 Aidone EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-drago-p-zza-armerina-aidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9685844237666427772&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-drago-p-zza-armerina-aidone.it.html

### 18. Bed & Breakfast Le Giare
- **id:** `7e396785-86eb-4e99-8487-a68adf695bdb`
- **source:** onboarding
- **slug:** `bed-breakfast-le-giare-aidone`
- **città:** Aidone
- **indirizzo:** Via Domenico Minolfi, 13, 94010 Aidone EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-le-giare-aidone
- **sito:** http://www.legiareaidone.it/
- **Google Maps:** https://maps.google.com/?cid=2176231530104812700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-le-giare-aidone.it.html

### 19. Hotel Morgantina Ibuzione Elettrodomestici S.R.L
- **id:** `44187b3c-6bc1-4c4c-9788-55dee7c532d9`
- **source:** onboarding
- **slug:** `hotel-morgantina-ibuzione-elettrodomestici-s-r-l-aidone`
- **città:** Aidone
- **indirizzo:** Via Adelasia, 42, 94010 Aidone EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-morgantina-ibuzione-elettrodomestici-s-r-l-aidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16611538234453286878&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-morgantina-ibuzione-elettrodomestici-s-r-l-aidone.it.html

### 20. Morgantina Servizi&acc soc coop
- **id:** `60562a9c-5936-4572-bc05-bb489664f32b`
- **source:** onboarding
- **slug:** `morgantina-servizi-acc-soc-coop-aidone`
- **città:** Aidone
- **indirizzo:** Via Adelasia, 42, 94010 Aidone EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/morgantina-servizi-acc-soc-coop-aidone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11488877499860957987&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/morgantina-servizi-acc-soc-coop-aidone.it.html

### 21. Alba Sporting Hotel
- **id:** `c5fef2be-d849-4254-b7d1-00fc5d8085cb`
- **source:** onboarding
- **slug:** `alba-sporting-hotel-aielli`
- **città:** Aielli
- **indirizzo:** SS. Ovindoli, Viale Antonio Martini, 1, 67048 Rovere AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-sporting-hotel-aielli
- **sito:** http://www.albasportinghotel.it/
- **Google Maps:** https://maps.google.com/?cid=3031977383640877845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-sporting-hotel-aielli.it.html

### 22. B&b n' gima all' ara
- **id:** `ee6d5e28-10f6-4cf2-9ca5-a93681c04148`
- **source:** onboarding
- **slug:** `b-b-n-gima-all-ara-aielli`
- **città:** Aielli
- **indirizzo:** V. Vallone, 5, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-n-gima-all-ara-aielli
- **sito:** https://centrestay.eu/la-locanda-ngima-all-ara-aielli/
- **Google Maps:** https://maps.google.com/?cid=4326701151515308281&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-n-gima-all-ara-aielli.it.html

### 23. Grand Hotel delle Rocche, Ristorante Le Terrazze
- **id:** `a6377cc3-0923-4063-bc28-9a50f6375a60`
- **source:** onboarding
- **slug:** `grand-hotel-delle-rocche-ristorante-le-terrazze-aielli`
- **città:** Aielli
- **indirizzo:** Via Comunale per Secinaro, 220, 67048 Rocca di Mezzo AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-delle-rocche-ristorante-le-terrazze-aielli
- **sito:** https://www.grandhoteldellerocche.it/
- **Google Maps:** https://maps.google.com/?cid=9505285721016060664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-delle-rocche-ristorante-le-terrazze-aielli.it.html

### 24. Hotel Il Fortino
- **id:** `2bb4b76f-7557-4159-8c01-6bbc6cdd38ab`
- **source:** onboarding
- **slug:** `hotel-il-fortino-aielli`
- **città:** Aielli
- **indirizzo:** 42°04'13.3"N 13°33'10.7"E, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-fortino-aielli
- **sito:** http://hotelilfortino.com/
- **Google Maps:** https://maps.google.com/?cid=10926599673688279981&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-fortino-aielli.it.html

### 25. Hotel Paradiso
- **id:** `c7ba3917-150e-44ec-b8d8-18e981a6f910`
- **source:** onboarding
- **slug:** `hotel-paradiso-aielli`
- **città:** Aielli
- **indirizzo:** Località Margine, 7, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-aielli
- **sito:** http://www.hotelparadisocelano.it/
- **Google Maps:** https://maps.google.com/?cid=15374789271896315568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-aielli.it.html

### 26. Hotel Residence Il Feudo Dei Pierleoni
- **id:** `28315666-13c6-4404-a189-a937813ddc92`
- **source:** onboarding
- **slug:** `hotel-residence-il-feudo-dei-pierleoni-aielli`
- **città:** Aielli
- **indirizzo:** 67041 Aielli AQ, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-il-feudo-dei-pierleoni-aielli
- **sito:** http://www.hotelresidenceilfeudo.it/
- **Google Maps:** https://maps.google.com/?cid=4818655627303577516&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-il-feudo-dei-pierleoni-aielli.it.html

### 27. Hotel Ristorante Le Gole
- **id:** `824433a0-27d6-4cff-a983-7e4b23ca26e4`
- **source:** onboarding
- **slug:** `hotel-ristorante-le-gole-aielli`
- **città:** Aielli
- **indirizzo:** Contrada Sardellino 3, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-le-gole-aielli
- **sito:** https://www.hotelristorantelegole.it/
- **Google Maps:** https://maps.google.com/?cid=16734278486809733270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-le-gole-aielli.it.html

### 28. Il Borgo
- **id:** `306c6cd6-3793-4d30-a5cd-27310f69f730`
- **source:** onboarding
- **slug:** `il-borgo-aielli`
- **città:** Aielli
- **indirizzo:** Via R. Maccallini, 16, 67041 Aielli Stazione AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-aielli
- **sito:** https://www.bedandbreakfast.eu/bed-and-breakfast-it/aielli/il-borgo/5944821/
- **Google Maps:** https://maps.google.com/?cid=3617175360771661402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-aielli.it.html

### 29. Interstellar
- **id:** `311de539-71a4-41ac-a4a8-e02a3665ac9c`
- **source:** onboarding
- **slug:** `interstellar-aielli`
- **città:** Aielli
- **indirizzo:** Via Risorgimento, 26, 67040 Aielli Stazione AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/interstellar-aielli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2234310023545329131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/interstellar-aielli.it.html

### 30. postAielli B&B
- **id:** `adbf50fd-9240-4d51-8f3c-4f1bdd2dc78f`
- **source:** onboarding
- **slug:** `postaielli-b-b-aielli`
- **città:** Aielli
- **indirizzo:** Piazza Regina Margherita, 10, 67041 Aielli AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/postaielli-b-b-aielli
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3134668380958853615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/postaielli-b-b-aielli.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

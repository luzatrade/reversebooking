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

## Batch 008 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel ibis Styles Catania Acireale
- **id:** `c6a9ba4a-286d-4651-9389-4527abeae319`
- **source:** onboarding
- **slug:** `hotel-ibis-styles-catania-acireale-acireale`
- **città:** Acireale
- **indirizzo:** Via Madonna delle Grazie, 98A/B, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ibis-styles-catania-acireale-acireale
- **sito:** https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=7557&merchantid=seo-maps-IT-7557&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps
- **Google Maps:** https://maps.google.com/?cid=5292493915771907078&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ibis-styles-catania-acireale-acireale.it.html

### 2. Hotel Orizzonte Acireale
- **id:** `31921986-7bc0-4f0f-88d0-c7e0247ea6db`
- **source:** onboarding
- **slug:** `hotel-orizzonte-acireale-acireale`
- **città:** Acireale
- **indirizzo:** Viale Cristoforo Colombo, 2, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orizzonte-acireale-acireale
- **sito:** http://www.hotelorizzonte.it/
- **Google Maps:** https://maps.google.com/?cid=1644350855182559978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orizzonte-acireale-acireale.it.html

### 3. Hotel Santa Tecla Palace
- **id:** `fa8f5b2d-91e7-4f22-abdd-239246a0edea`
- **source:** onboarding
- **slug:** `hotel-santa-tecla-palace-acireale`
- **città:** Acireale
- **indirizzo:** Via Balestrate, 100, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santa-tecla-palace-acireale
- **sito:** https://www.hotelsantatecla.it/it/index.html
- **Google Maps:** https://maps.google.com/?cid=12218259442177971536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santa-tecla-palace-acireale.it.html

### 4. Il vecchio sentiero
- **id:** `c561c600-0b11-45ab-8c88-e4082deafea8`
- **source:** onboarding
- **slug:** `il-vecchio-sentiero-acireale`
- **città:** Acireale
- **indirizzo:** Via Aranci, 61, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vecchio-sentiero-acireale
- **sito:** https://ilvecchiosentierobeb.it/
- **Google Maps:** https://maps.google.com/?cid=6797500834523562677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vecchio-sentiero-acireale.it.html

### 5. Luxury B&b Euphorbia
- **id:** `9a3f0a4d-555d-460a-8a7b-3fcb8793c7ab`
- **source:** onboarding
- **slug:** `luxury-b-b-euphorbia-acireale`
- **città:** Acireale
- **indirizzo:** Via Canale Torto, 2, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/luxury-b-b-euphorbia-acireale
- **sito:** https://luxurybeb-euphorbia.it/
- **Google Maps:** https://maps.google.com/?cid=3905230478008221122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/luxury-b-b-euphorbia-acireale.it.html

### 6. Palazzo Giovanni Bed and Breakfast
- **id:** `0eacd768-0a35-46db-bce2-a6caf604feb4`
- **source:** onboarding
- **slug:** `palazzo-giovanni-bed-and-breakfast-acireale`
- **città:** Acireale
- **indirizzo:** Via XXI Aprile, 103, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-giovanni-bed-and-breakfast-acireale
- **sito:** https://www.palazzogiovanni.it/
- **Google Maps:** https://maps.google.com/?cid=17646497128082213716&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-giovanni-bed-and-breakfast-acireale.it.html

### 7. Residenza Cavour
- **id:** `591d2bbe-2b34-4cf5-9172-5ad41ca66367`
- **source:** onboarding
- **slug:** `residenza-cavour-acireale`
- **città:** Acireale
- **indirizzo:** Via Camillo Benso Conte di Cavour, 17, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-cavour-acireale
- **sito:** http://www.residenzacavour.net/
- **Google Maps:** https://maps.google.com/?cid=12780652657312545909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-cavour-acireale.it.html

### 8. Riflessi Acireale Palace Suites
- **id:** `19cd0f42-7ccb-402a-9e6e-2969f9e863cc`
- **source:** onboarding
- **slug:** `riflessi-acireale-palace-suites-acireale`
- **città:** Acireale
- **indirizzo:** Via S. Martino, 121, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/riflessi-acireale-palace-suites-acireale
- **sito:** https://www.riflessiacireale.it/
- **Google Maps:** https://maps.google.com/?cid=10785279789207901398&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/riflessi-acireale-palace-suites-acireale.it.html

### 9. Savoia Residence
- **id:** `ff472eba-a13c-4b7b-a2be-7b7bf273b6e2`
- **source:** onboarding
- **slug:** `savoia-residence-acireale`
- **città:** Acireale
- **indirizzo:** Corso Savoia, 19, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/savoia-residence-acireale
- **sito:** http://www.savoiaresidence.it/
- **Google Maps:** https://maps.google.com/?cid=9132611131045464138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/savoia-residence-acireale.it.html

### 10. Villa Arianna Acireale
- **id:** `db2c51e9-2fe3-4bf0-862b-a3b439dc5b49`
- **source:** onboarding
- **slug:** `villa-arianna-acireale-acireale`
- **città:** Acireale
- **indirizzo:** Via Lazzaretto, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-arianna-acireale-acireale
- **sito:** https://www.villariannacireale.it/
- **Google Maps:** https://maps.google.com/?cid=14588448331727187951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-arianna-acireale-acireale.it.html

### 11. Villa Corallo dell'Etna
- **id:** `045a1320-d80a-4fc0-af03-22862c0b7cf6`
- **source:** onboarding
- **slug:** `villa-corallo-dell-etna-acireale`
- **città:** Acireale
- **indirizzo:** Via Allegracuore, 21, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-corallo-dell-etna-acireale
- **sito:** http://www.villacorallodelletna.com/
- **Google Maps:** https://maps.google.com/?cid=6523662924129684005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-corallo-dell-etna-acireale.it.html

### 12. Villa Feluchia B&B
- **id:** `f9435d6c-2187-451c-b3d4-40017be89f97`
- **source:** onboarding
- **slug:** `villa-feluchia-b-b-acireale`
- **città:** Acireale
- **indirizzo:** Via Collegio Fiandaca, 44/A, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-feluchia-b-b-acireale
- **sito:** http://www.villafeluchia.it/
- **Google Maps:** https://maps.google.com/?cid=15924028223723162782&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-feluchia-b-b-acireale.it.html

### 13. Wave Hotel
- **id:** `f595cfa1-6300-403e-8df4-80b4dd443a9a`
- **source:** onboarding
- **slug:** `wave-hotel-acireale`
- **città:** Acireale
- **indirizzo:** Viale della Fiera Franca, 33, 95024 Acireale CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/wave-hotel-acireale
- **sito:** http://www.wavehotel.it/
- **Google Maps:** https://maps.google.com/?cid=7274828284893477134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/wave-hotel-acireale.it.html

### 14. B&B La Montagnarosa
- **id:** `321b1830-4300-4d0c-aee1-ba4935557235`
- **source:** onboarding
- **slug:** `b-b-la-montagnarosa-acquafondata`
- **città:** Acquafondata
- **indirizzo:** Via Mainarde, 86070 Castelnuovo A Volturno IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-montagnarosa-acquafondata
- **sito:** https://www.montagnarosa.it/
- **Google Maps:** https://maps.google.com/?cid=5403148103652006033&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-montagnarosa-acquafondata.it.html

### 15. La Sorgente
- **id:** `b33014ac-abec-418a-a602-1553dcc36525`
- **source:** onboarding
- **slug:** `la-sorgente-acquafondata`
- **città:** Acquafondata
- **indirizzo:** Viale Sandro Pertini, 12, 86070 Rocchetta Alta IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sorgente-acquafondata
- **sito:** https://la-sorgente.amolitalia.top/
- **Google Maps:** https://maps.google.com/?cid=2857732575346086444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sorgente-acquafondata.it.html

### 16. B&B KA EDDA
- **id:** `34f9b46d-62b1-477a-b073-48e0ae453a1d`
- **source:** onboarding
- **slug:** `b-b-ka-edda-acquaformosa`
- **città:** Acquaformosa
- **indirizzo:** Via Fontana Vecchia, 61, 87010 Acquaformosa CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ka-edda-acquaformosa
- **sito:** https://bb-ka-edda.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=2799173196097886021&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ka-edda-acquaformosa.it.html

### 17. Caffè ù giruni
- **id:** `8ec1789b-c31c-4e86-b8e5-7de4aa74ce58`
- **source:** onboarding
- **slug:** `caffe-u-giruni-acquaformosa`
- **città:** Acquaformosa
- **indirizzo:** Rione Borgonuovo, 14, 87010 San Donato di Ninea CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caffe-u-giruni-acquaformosa
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14355740196041646221&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caffe-u-giruni-acquaformosa.it.html

### 18. Hotel Club San Diego
- **id:** `7391d012-0b4a-4b30-98a4-f5431cd68a93`
- **source:** onboarding
- **slug:** `hotel-club-san-diego-acquafredda`
- **città:** Acquafredda
- **indirizzo:** Via Nazionale, 59, 85046 Acquafredda PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-club-san-diego-acquafredda
- **sito:** http://www.hotelsandiego.it/
- **Google Maps:** https://maps.google.com/?cid=7347648245259827877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-club-san-diego-acquafredda.it.html

### 19. Palazzo Bed and Breakfast
- **id:** `116ba6b3-e7e8-42f2-893b-5feec52b2244`
- **source:** onboarding
- **slug:** `palazzo-bed-and-breakfast-acquafredda`
- **città:** Acquafredda
- **indirizzo:** Via Macallè, 13, 25012 Mezzane BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bed-and-breakfast-acquafredda
- **sito:** https://www.bbpalazzo.it/
- **Google Maps:** https://maps.google.com/?cid=17232064707195748893&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bed-and-breakfast-acquafredda.it.html

### 20. Albergo Leon D'Oro
- **id:** `deda085f-0202-4adc-8c18-3b10595c4155`
- **source:** onboarding
- **slug:** `albergo-leon-d-oro-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via Flaminia, 213, 61041 Acqualagna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-leon-d-oro-acqualagna
- **sito:** https://www.leondoroalbergo.com/
- **Google Maps:** https://maps.google.com/?cid=13408750040859020159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-leon-d-oro-acqualagna.it.html

### 21. Albergo Ristorante Birra al Pozzo
- **id:** `a8fb3737-ffcf-43c1-9484-364427e97524`
- **source:** onboarding
- **slug:** `albergo-ristorante-birra-al-pozzo-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Pianacce, 12, 61041 Acqualagna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-birra-al-pozzo-acqualagna
- **sito:** http://www.birraalpozzo.it/
- **Google Maps:** https://maps.google.com/?cid=7100953613091512718&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-birra-al-pozzo-acqualagna.it.html

### 22. Albergo Shine Acqualagna
- **id:** `94c837f4-2cec-40b5-9813-2d7b0f88668d`
- **source:** onboarding
- **slug:** `albergo-shine-acqualagna-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via Aldo Gamba, 56, 61041 Acqualagna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-shine-acqualagna-acqualagna
- **sito:** http://www.shineacqualagna.it/
- **Google Maps:** https://maps.google.com/?cid=17591381465437756308&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-shine-acqualagna-acqualagna.it.html

### 23. B&B Aquilegia
- **id:** `a3a3b708-4926-43a7-b6e4-5cdda90cb043`
- **source:** onboarding
- **slug:** `b-b-aquilegia-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via Furlo, 12, 61041 Acqualagna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aquilegia-acqualagna
- **sito:** https://www.aquilegiafurlo.it/
- **Google Maps:** https://maps.google.com/?cid=18397482480774371452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aquilegia-acqualagna.it.html

### 24. B&B Canavaccio
- **id:** `543cef03-99b5-467f-8e54-952de61a7135`
- **source:** onboarding
- **slug:** `b-b-canavaccio-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via Nazionale, 45/C - Loc, 61029 Canavaccio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-canavaccio-acqualagna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12298356956115149700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-canavaccio-acqualagna.it.html

### 25. B&b Monte San Pietro
- **id:** `f192d09b-8000-43c3-a7f0-e23f1da576ae`
- **source:** onboarding
- **slug:** `b-b-monte-san-pietro-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Località Monte S. Pietro, 98, 61049 Muraglione PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-monte-san-pietro-acqualagna
- **sito:** https://beb.it/montesanpietro
- **Google Maps:** https://maps.google.com/?cid=1969988647486772435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-monte-san-pietro-acqualagna.it.html

### 26. InLoco - Natural Experience
- **id:** `457c45c4-9660-4f36-9b5c-aad8886fda85`
- **source:** onboarding
- **slug:** `inloco-natural-experience-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via G. Marconi, 29, 61041 Acqualagna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inloco-natural-experience-acqualagna
- **sito:** https://inlocoitaly.com/
- **Google Maps:** https://maps.google.com/?cid=1307258085139659951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inloco-natural-experience-acqualagna.it.html

### 27. Ristorante Hotel La Ginestra - Gola del Furlo
- **id:** `d8d7715b-de59-40d5-b6a3-594608572512`
- **source:** onboarding
- **slug:** `ristorante-hotel-la-ginestra-gola-del-furlo-acqualagna`
- **città:** Acqualagna
- **indirizzo:** Via Furlo, 15-17, 61041 PASSO DEL FURLO PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-la-ginestra-gola-del-furlo-acqualagna
- **sito:** https://ginestrafurlo.it/
- **Google Maps:** https://maps.google.com/?cid=5360573491691053146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-la-ginestra-gola-del-furlo-acqualagna.it.html

### 28. B&B Cascina le Madonne
- **id:** `2de2ad94-ec31-4e60-addb-fa1b35afacd4`
- **source:** onboarding
- **slug:** `b-b-cascina-le-madonne-acquanegra-cremonese`
- **città:** Acquanegra Cremonese
- **indirizzo:** Via Pizzighettone, 4, 26028 Luignano CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-le-madonne-acquanegra-cremonese
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13613331580804774327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-le-madonne-acquanegra-cremonese.it.html

### 29. Cremona Palace Hotel
- **id:** `d8a543d6-3dd2-46a7-bb94-919f18f314a2`
- **source:** onboarding
- **slug:** `cremona-palace-hotel-acquanegra-cremonese`
- **città:** Acquanegra Cremonese
- **indirizzo:** Via Castelleone, 62, 26022 Costa Sant'Abramo CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cremona-palace-hotel-acquanegra-cremonese
- **sito:** http://www.cremonapalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=18229584750137873355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cremona-palace-hotel-acquanegra-cremonese.it.html

### 30. Affittacamere Cigole
- **id:** `7c3ce048-5161-4abf-8e8c-fce4941263df`
- **source:** onboarding
- **slug:** `affittacamere-cigole-acquanegra-sul-chiese`
- **città:** Acquanegra sul Chiese
- **indirizzo:** Vicolo Martinoni, 3, 25020 Cigole (BS), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-cigole-acquanegra-sul-chiese
- **sito:** http://www.affittacamerecigole.it/
- **Google Maps:** https://maps.google.com/?cid=4435911450363540831&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-cigole-acquanegra-sul-chiese.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

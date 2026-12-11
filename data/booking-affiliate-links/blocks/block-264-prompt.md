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

## Batch 264 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Ramon
- **id:** `bae37668-e921-45c4-93d7-deed2d5590b8`
- **source:** onboarding
- **slug:** `hotel-ramon-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda sot Ciapiaa, 4, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ramon-campitello-di-fassa
- **sito:** http://www.hotelramon.it/
- **Google Maps:** https://maps.google.com/?cid=16021444124488716538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ramon-campitello-di-fassa.it.html

### 2. Hotel Salvan con spa e piscina
- **id:** `b51aea5a-e12f-4b14-94b3-800f354ad01a`
- **source:** onboarding
- **slug:** `hotel-salvan-con-spa-e-piscina-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Streda Dolomites, 10, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-salvan-con-spa-e-piscina-campitello-di-fassa
- **sito:** http://www.hotelsalvan.it/
- **Google Maps:** https://maps.google.com/?cid=9320968166125044773&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-salvan-con-spa-e-piscina-campitello-di-fassa.it.html

### 3. Hotel San Giusto Campitello
- **id:** `d56b5960-166a-421d-8d0d-d3ffdb61604b`
- **source:** onboarding
- **slug:** `hotel-san-giusto-campitello-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Strèda Roma, 1, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giusto-campitello-campitello-di-fassa
- **sito:** http://www.san-giusto.it/
- **Google Maps:** https://maps.google.com/?cid=4970795536260142089&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giusto-campitello-campitello-di-fassa.it.html

### 4. Hotel Sella Ronda
- **id:** `80879113-6bed-4d78-9bbe-a967c27bfa1e`
- **source:** onboarding
- **slug:** `hotel-sella-ronda-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Via Pent de Sera, 36, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sella-ronda-campitello-di-fassa
- **sito:** http://www.hotelsellaronda.it/
- **Google Maps:** https://maps.google.com/?cid=6065126108363315633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sella-ronda-campitello-di-fassa.it.html

### 5. Hotel Stella Montis
- **id:** `e1432de2-d821-4876-81a9-0597076cc730`
- **source:** onboarding
- **slug:** `hotel-stella-montis-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Str. de Col da Fae, 56, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-montis-campitello-di-fassa
- **sito:** http://www.stellamontis.it/
- **Google Maps:** https://maps.google.com/?cid=9523993942936569927&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-montis-campitello-di-fassa.it.html

### 6. Park Hotel Fedora
- **id:** `424868e2-24c5-4d8a-bea0-02f69996148d`
- **source:** onboarding
- **slug:** `park-hotel-fedora-campitello-di-fassa`
- **città:** Campitello di Fassa
- **indirizzo:** Str. Veia, 18, 38031 Campitello di Fassa TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-fedora-campitello-di-fassa
- **sito:** http://www.fedorahp.com/
- **Google Maps:** https://maps.google.com/?cid=1789333295719925843&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-fedora-campitello-di-fassa.it.html

### 7. B&B Margarita D'Austria
- **id:** `a52edbee-d9b3-4622-b78b-1782f0afc5ef`
- **source:** onboarding
- **slug:** `b-b-margarita-d-austria-campli`
- **città:** Campli
- **indirizzo:** Via Claudio Ferrucci, 10, 64012 Campli TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-margarita-d-austria-campli
- **sito:** http://www.margaritadaustria.it/
- **Google Maps:** https://maps.google.com/?cid=2282482998520817478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-margarita-d-austria-campli.it.html

### 8. Hotel Remigio I
- **id:** `f87c2c89-765b-4710-8255-624d26c7c156`
- **source:** onboarding
- **slug:** `hotel-remigio-i-campli`
- **città:** Campli
- **indirizzo:** SP76, 64010 Località San Giacomo - Monte, TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-remigio-i-campli
- **sito:** https://www.facebook.com/HotelRemigio1/
- **Google Maps:** https://maps.google.com/?cid=16999671625233950468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-remigio-i-campli.it.html

### 9. B&B Mare Nostrum
- **id:** `c8ab84a3-52c0-4312-ae03-7f923c1bd990`
- **source:** onboarding
- **slug:** `b-b-mare-nostrum-campo-calabro`
- **città:** Campo Calabro
- **indirizzo:** "Via Villaggio Limoneto, 49, 89135 Catona RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mare-nostrum-campo-calabro
- **sito:** http://www.bebmarenostrum.it/
- **Google Maps:** https://maps.google.com/?cid=16332726073739732277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mare-nostrum-campo-calabro.it.html

### 10. B&Benny
- **id:** `70cddc94-5288-4d37-8800-3db9ebf7a613`
- **source:** onboarding
- **slug:** `b-benny-campo-calabro`
- **città:** Campo Calabro
- **indirizzo:** Via Nazionale, 1/D, 89135 Gallico RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-benny-campo-calabro
- **sito:** http://www.bebenny.com/
- **Google Maps:** https://maps.google.com/?cid=3896853742119660173&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-benny-campo-calabro.it.html

### 11. Albergo Pensione Fonte Romana
- **id:** `c6bb41ed-8735-4f3d-ad17-ea2d48648dd5`
- **source:** onboarding
- **slug:** `albergo-pensione-fonte-romana-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Caramanico, 9, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-pensione-fonte-romana-campo-di-giove
- **sito:** https://albergo-pensione-fonte-romana.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=1919891278788521905&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-pensione-fonte-romana-campo-di-giove.it.html

### 12. B&B "La Majella"
- **id:** `f07595fe-0d22-41a3-94cc-090817b70b5b`
- **source:** onboarding
- **slug:** `b-b-la-majella-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Brigata Maiella, 1, 67030 Campo di Giove (AQ)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-majella-campo-di-giove
- **sito:** https://www.facebook.com/pages/BedandBreakfast-La-Majella/835655939791113
- **Google Maps:** https://maps.google.com/?cid=16227660685192163646&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-majella-campo-di-giove.it.html

### 13. B&B Casa Antonetti
- **id:** `c917745a-f351-4636-8900-e8f5ef73f19d`
- **source:** onboarding
- **slug:** `b-b-casa-antonetti-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Largo Colle, 21/23, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-antonetti-campo-di-giove
- **sito:** http://www.casaantonetti.info/
- **Google Maps:** https://maps.google.com/?cid=12753839725564578071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-antonetti-campo-di-giove.it.html

### 14. B&B Il Vecchio Lupo Campo di Giove
- **id:** `e45fa91a-af52-438d-be34-932f2b078718`
- **source:** onboarding
- **slug:** `b-b-il-vecchio-lupo-campo-di-giove-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Ricciardi, 3, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-vecchio-lupo-campo-di-giove-campo-di-giove
- **sito:** http://beb.it/ilvecchiolupo/it/
- **Google Maps:** https://maps.google.com/?cid=2632540155522871944&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-vecchio-lupo-campo-di-giove-campo-di-giove.it.html

### 15. B&B La Pretèra
- **id:** `e3423cd2-bd1b-4d0a-be40-3f28120d56ad`
- **source:** onboarding
- **slug:** `b-b-la-pretera-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Dante, 28, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-pretera-campo-di-giove
- **sito:** http://www.lapretera.com/foto.html
- **Google Maps:** https://maps.google.com/?cid=4829042379938108847&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-pretera-campo-di-giove.it.html

### 16. Bed and Breakfast “Pastore Abruzzese”
- **id:** `06dc29f2-18df-4fc3-be8c-657b6377040d`
- **source:** onboarding
- **slug:** `bed-and-breakfast-pastore-abruzzese-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Alessandro Volta, 4, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-pastore-abruzzese-campo-di-giove
- **sito:** http://bbpastoreabruzzese.it/
- **Google Maps:** https://maps.google.com/?cid=14047914911442167910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-pastore-abruzzese-campo-di-giove.it.html

### 17. Camping Orsa Minore
- **id:** `b81f00a1-7a1b-4b77-b70f-e87cf6f7bbdf`
- **source:** onboarding
- **slug:** `camping-orsa-minore-campo-di-giove-2`
- **città:** Campo di Giove
- **indirizzo:** Via G. Marconi, 16, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-orsa-minore-campo-di-giove-2
- **sito:** https://cooperativatavolarotonda.com/
- **Google Maps:** https://maps.google.com/?cid=9990389235047994054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-orsa-minore-campo-di-giove-2.it.html

### 18. Camping Orsa Minore
- **id:** `fac8d1d3-4222-44e1-8a12-45d209fdbef3`
- **source:** onboarding
- **slug:** `camping-orsa-minore-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Via Pinete Del Pizzalto, 9, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-orsa-minore-campo-di-giove
- **sito:** https://www.campingorsaminore.it/
- **Google Maps:** https://maps.google.com/?cid=10846201034744386503&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-orsa-minore-campo-di-giove.it.html

### 19. Hotel Abruzzo
- **id:** `76b709e2-0473-457b-965a-416acb94eb85`
- **source:** onboarding
- **slug:** `hotel-abruzzo-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Viale Sulmona, 40, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-abruzzo-campo-di-giove
- **sito:** http://www.hotelabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=14477989740888837090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-abruzzo-campo-di-giove.it.html

### 20. Locanda Camilla
- **id:** `c42baa1a-2cf0-4db1-a1e8-51d2f47a7f22`
- **source:** onboarding
- **slug:** `locanda-camilla-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** Piazza G. Del Mastro, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-camilla-campo-di-giove
- **sito:** http://www.locandacamilla.it/
- **Google Maps:** https://maps.google.com/?cid=6008986782726511006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-camilla-campo-di-giove.it.html

### 21. Pensione Ristorante Belvedere
- **id:** `27b564ee-4b05-4d8c-b667-d28e33b9c76e`
- **source:** onboarding
- **slug:** `pensione-ristorante-belvedere-campo-di-giove`
- **città:** Campo di Giove
- **indirizzo:** via berardino de vincentiis, 36, 67030 Campo di Giove AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-ristorante-belvedere-campo-di-giove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18135237421557277116&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-ristorante-belvedere-campo-di-giove.it.html

### 22. Agriturismo Bacherhof
- **id:** `42e9cddd-cdaa-49ea-a583-0e7ae109ff94`
- **source:** onboarding
- **slug:** `agriturismo-bacherhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** 279, 39049 Val di Vizze BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-bacherhof-campo-di-trens-freienfeld
- **sito:** http://www.bacherhof.net/
- **Google Maps:** https://maps.google.com/?cid=8173871907954396440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-bacherhof-campo-di-trens-freienfeld.it.html

### 23. Albergo Bellavista
- **id:** `60c7054a-189f-4732-85de-cef06135dc3e`
- **source:** onboarding
- **slug:** `albergo-bellavista-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Località Dosso, 11, 39040 Campo di Trens BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bellavista-campo-di-trens-freienfeld
- **sito:** http://www.schoenblick-egg.it/
- **Google Maps:** https://maps.google.com/?cid=4344611287366188508&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bellavista-campo-di-trens-freienfeld.it.html

### 24. Albergo Larch
- **id:** `8882a2b6-8eee-4331-96ce-76e649a1165d`
- **source:** onboarding
- **slug:** `albergo-larch-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Brennero, 1, 39040 Campo di Trens BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-larch-campo-di-trens-freienfeld
- **sito:** http://www.hotellarch.it/
- **Google Maps:** https://maps.google.com/?cid=2866555036512285581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-larch-campo-di-trens-freienfeld.it.html

### 25. Anett hotel
- **id:** `cade02c1-8e05-4176-8895-74d5fa57e3d9`
- **source:** onboarding
- **slug:** `anett-hotel-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Giovo, 24, 39040 Racines BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anett-hotel-campo-di-trens-freienfeld
- **sito:** https://www.anett-hotel.com/?utm_source=GMB-Hotel&utm_medium=Website&utm_campaign=GoogleMyBusiness
- **Google Maps:** https://maps.google.com/?cid=3542164427304322100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anett-hotel-campo-di-trens-freienfeld.it.html

### 26. Hotel Gasthaus Post
- **id:** `7f915a97-2ee4-44f8-b476-1a53973460e2`
- **source:** onboarding
- **slug:** `hotel-gasthaus-post-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Freienfeld . Südtirol . Italien IT, Innozenz-Barat-Straße, 5, 39040 Campo di Trens in
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-gasthaus-post-campo-di-trens-freienfeld
- **sito:** http://www.post-trens.it/
- **Google Maps:** https://maps.google.com/?cid=9258670781171746062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-gasthaus-post-campo-di-trens-freienfeld.it.html

### 27. Hotel Ratschingserhof
- **id:** `0dbf9bda-ccac-4cfd-ab5d-d11ad9dc0411`
- **source:** onboarding
- **slug:** `hotel-ratschingserhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Stanghe, 4, 39040 Stanghe BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ratschingserhof-campo-di-trens-freienfeld
- **sito:** https://www.ratschingserhof.com/de/hotel-ratschings.html
- **Google Maps:** https://maps.google.com/?cid=10535155214866744459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ratschingserhof-campo-di-trens-freienfeld.it.html

### 28. Hotel Restaurant Schaurhof
- **id:** `6127a56b-5fc8-4ee2-a017-623fdd9f7413`
- **source:** onboarding
- **slug:** `hotel-restaurant-schaurhof-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Frazione Novale di Sotto, 20, 39049 Vipiteno BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-restaurant-schaurhof-campo-di-trens-freienfeld
- **sito:** https://www.schaurhof.it/it/hotel-vipiteno.html
- **Google Maps:** https://maps.google.com/?cid=2644362717343154355&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-restaurant-schaurhof-campo-di-trens-freienfeld.it.html

### 29. Hotel Sachsenklemme
- **id:** `21e363e2-9aea-4e28-b5a3-7faa6e2e877a`
- **source:** onboarding
- **slug:** `hotel-sachsenklemme-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Sacco, 1, 39045 Fortezza BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sachsenklemme-campo-di-trens-freienfeld
- **sito:** http://www.sachsenklemme.it/
- **Google Maps:** https://maps.google.com/?cid=14269820057831498941&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sachsenklemme-campo-di-trens-freienfeld.it.html

### 30. Hotel Saxl
- **id:** `1a7101b2-db38-4f10-9979-e39c357619df`
- **source:** onboarding
- **slug:** `hotel-saxl-campo-di-trens-freienfeld`
- **città:** Campo di Trens/Freienfeld
- **indirizzo:** Via Brennero, 5, 39040 Campo di Trens BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-saxl-campo-di-trens-freienfeld
- **sito:** http://www.saxl.it/
- **Google Maps:** https://maps.google.com/?cid=12851089603289054046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-saxl-campo-di-trens-freienfeld.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

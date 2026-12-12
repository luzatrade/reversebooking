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

## Batch 354 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Villa dei Desideri - Bed and Breakfast Chieti
- **id:** `08ef32d9-8b42-4bc4-a05e-c03294aedd17`
- **source:** onboarding
- **slug:** `b-b-villa-dei-desideri-bed-and-breakfast-chieti-chieti`
- **città:** Chieti
- **indirizzo:** Strada Pila, 1, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-dei-desideri-bed-and-breakfast-chieti-chieti
- **sito:** https://villadesideri.it/
- **Google Maps:** https://maps.google.com/?cid=4731835022620027302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-dei-desideri-bed-and-breakfast-chieti-chieti.it.html

### 2. Best Western Hotel Parco Paglia
- **id:** `896e7a7f-dc5d-4332-8343-1c7b927cfcb8`
- **source:** onboarding
- **slug:** `best-western-hotel-parco-paglia-chieti`
- **città:** Chieti
- **indirizzo:** Via Erasmo Piaggio, 13, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-parco-paglia-chieti
- **sito:** http://www.parcopagliahotel.it/
- **Google Maps:** https://maps.google.com/?cid=6752918409560259366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-parco-paglia-chieti.it.html

### 3. Desy B&B
- **id:** `4c092229-04df-42ac-ae34-125fd2162c99`
- **source:** onboarding
- **slug:** `desy-b-b-chieti`
- **città:** Chieti
- **indirizzo:** Via dei Vestini, 70/A, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/desy-b-b-chieti
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16263104419849146271&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/desy-b-b-chieti.it.html

### 4. Domvs tva
- **id:** `0d6aaea3-0f82-4c0c-aa83-440087c9bf31`
- **source:** onboarding
- **slug:** `domvs-tva-chieti`
- **città:** Chieti
- **indirizzo:** Piazza Garibaldi, 12, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domvs-tva-chieti
- **sito:** https://yusufrecommends.com/domus-tua-chieti-italy
- **Google Maps:** https://maps.google.com/?cid=1076221423899478047&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domvs-tva-chieti.it.html

### 5. Frapippo B&B
- **id:** `6c3ffae5-3c14-4fc6-ba71-6194bd2d91b4`
- **source:** onboarding
- **slug:** `frapippo-b-b-chieti`
- **città:** Chieti
- **indirizzo:** Str. Peschiera, 102, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/frapippo-b-b-chieti
- **sito:** http://it.bookinghotel.site/
- **Google Maps:** https://maps.google.com/?cid=18323847648046837638&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/frapippo-b-b-chieti.it.html

### 6. Galè Suite Apartment
- **id:** `91d6ad04-7ec1-4f4e-91c0-bee3a641332e`
- **source:** onboarding
- **slug:** `gale-suite-apartment-chieti`
- **città:** Chieti
- **indirizzo:** Viale Abruzzo, 70, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gale-suite-apartment-chieti
- **sito:** https://www.galesuiteapartment.it/
- **Google Maps:** https://maps.google.com/?cid=12117137884772957111&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gale-suite-apartment-chieti.it.html

### 7. Grande Albergo Abruzzo
- **id:** `d86e0323-fcee-4ff8-ba11-35368dde8eca`
- **source:** onboarding
- **slug:** `grande-albergo-abruzzo-chieti`
- **città:** Chieti
- **indirizzo:** Via Asinio Herio, 20, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grande-albergo-abruzzo-chieti
- **sito:** https://www.grandealbergoabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=12108944246383815911&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grande-albergo-abruzzo-chieti.it.html

### 8. La Piccola Oasi
- **id:** `d6d8dd2c-bbe0-4819-b24f-8a53a58b9a9f`
- **source:** onboarding
- **slug:** `la-piccola-oasi-alanno`
- **città:** Chieti
- **indirizzo:** Via dei Vestini, 70/b, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-piccola-oasi-alanno
- **sito:** https://www.bblapiccolaoasi.it/
- **Google Maps:** https://maps.google.com/?cid=2903442190130923550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-piccola-oasi-alanno.it.html

### 9. Le Mirage
- **id:** `3303129c-c577-4b78-aecc-f99a5cefc6dc`
- **source:** onboarding
- **slug:** `le-mirage-chieti`
- **città:** Chieti
- **indirizzo:** Via dei Vestini, 70b, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-mirage-chieti
- **sito:** http://booking.com/
- **Google Maps:** https://maps.google.com/?cid=12625988750955954354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-mirage-chieti.it.html

### 10. LPH Dannunziano Country house
- **id:** `41e064b7-8bee-40e9-ad92-ddc707d80bf2`
- **source:** onboarding
- **slug:** `lph-dannunziano-country-house-chieti`
- **città:** Chieti
- **indirizzo:** Via F.lli Pomilio, 149, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lph-dannunziano-country-house-chieti
- **sito:** http://www.lphdannunzianocountryhouse.it/
- **Google Maps:** https://maps.google.com/?cid=11522675431702712320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lph-dannunziano-country-house-chieti.it.html

### 11. Nuovo Albergo
- **id:** `57d6f941-d71b-4290-ba3c-0d85b15ac958`
- **source:** onboarding
- **slug:** `nuovo-albergo-chieti`
- **città:** Chieti
- **indirizzo:** Viale B. Croce, 13, 66100 Chieti CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-albergo-chieti
- **sito:** http://www.nuovoalbergo.it/
- **Google Maps:** https://maps.google.com/?cid=9613894207859439821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-albergo-chieti.it.html

### 12. Hotel Mondial
- **id:** `85a1975f-10bc-4d9b-be9a-e39f4a8d63b9`
- **source:** onboarding
- **slug:** `hotel-mondial-abbadia-cerreto`
- **città:** Chignolo Po
- **indirizzo:** SS 9 Via Emilia, 2, 26867 Alberone (LO)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-mondial-abbadia-cerreto
- **sito:** https://hotel-mondial.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=9957081873902300027&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-mondial-abbadia-cerreto.it.html

### 13. Affittacamere al Cantoun
- **id:** `6d180f8c-eef6-4764-a2e8-57f45fc0658d`
- **source:** onboarding
- **slug:** `affittacamere-al-cantoun-chiomonte`
- **città:** Chiomonte
- **indirizzo:** Via Ramats, 8, 10050 Chiomonte TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-al-cantoun-chiomonte
- **sito:** http://www.alcantounchiomonte.it/
- **Google Maps:** https://maps.google.com/?cid=13868608081525802345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-al-cantoun-chiomonte.it.html

### 14. Alba Camere
- **id:** `2ef16ac5-e5f4-48c9-80ea-bb75084a3882`
- **source:** onboarding
- **slug:** `alba-camere-chiomonte`
- **città:** Chiomonte
- **indirizzo:** Via Asilo, 18, 10050 Chiomonte TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alba-camere-chiomonte
- **sito:** https://www.albacamerechiomonte.it/
- **Google Maps:** https://maps.google.com/?cid=8387297326691928124&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alba-camere-chiomonte.it.html

### 15. Zimmer Nadia
- **id:** `6d0f30f8-14a8-4a1b-8dd2-83b2986fd13d`
- **source:** onboarding
- **slug:** `zimmer-nadia-chiuppano`
- **città:** Chiuppano
- **indirizzo:** Via XXV Aprile Olim Serragli, 16, 36010 Chiuppano VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zimmer-nadia-chiuppano
- **sito:** https://recommendedbyjiri.eu/affitacamere-zimmer-nadia-italy
- **Google Maps:** https://maps.google.com/?cid=9568058029711700832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zimmer-nadia-chiuppano.it.html

### 16. Agriturismo Masseria Rossella
- **id:** `c9c0e0ea-8c28-4cb7-9e60-4198cb5f3e95`
- **source:** onboarding
- **slug:** `agriturismo-masseria-rossella-chiusa-sclafani`
- **città:** Chiusa Sclafani
- **indirizzo:** S.P. 5, Km 28,900, 90037 Rossella, PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-masseria-rossella-chiusa-sclafani
- **sito:** http://www.masseria-rossella.com/
- **Google Maps:** https://maps.google.com/?cid=5391891828203791908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-masseria-rossella-chiusa-sclafani.it.html

### 17. Il Ciliegio Locazione Turistica
- **id:** `c775f594-51bd-484d-a1a7-30e75d972a20`
- **source:** onboarding
- **slug:** `il-ciliegio-locazione-turistica-chiusa-sclafani`
- **città:** Chiusa Sclafani
- **indirizzo:** Via Ungheria, 99, 90033 Chiusa Sclafani PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-ciliegio-locazione-turistica-chiusa-sclafani
- **sito:** https://www.ilciliegio-bandb.it/
- **Google Maps:** https://maps.google.com/?cid=4907562226035312592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-ciliegio-locazione-turistica-chiusa-sclafani.it.html

### 18. Il Noce Antico
- **id:** `ed31662d-a66c-44f8-9961-20f6e9730ac0`
- **source:** onboarding
- **slug:** `il-noce-antico-chiusa-sclafani`
- **città:** Chiusa Sclafani
- **indirizzo:** Contrada Quaranta, 90033 Chiusa Sclafani PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-noce-antico-chiusa-sclafani
- **sito:** https://ilnoceantico.it/
- **Google Maps:** https://maps.google.com/?cid=2767723740026433214&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-noce-antico-chiusa-sclafani.it.html

### 19. Oscar dei Sapori
- **id:** `4a99280e-3f61-4764-9b8e-e02172cd710b`
- **source:** onboarding
- **slug:** `oscar-dei-sapori-chiusa-sclafani`
- **città:** Chiusa Sclafani
- **indirizzo:** Contrada Calcara, 90033, 90030 Chiusa Sclafani PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oscar-dei-sapori-chiusa-sclafani
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17047384997846168201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oscar-dei-sapori-chiusa-sclafani.it.html

### 20. Agriturismo Primo Bacio - IT008019B56FLUOB9S
- **id:** `22a20a23-532f-4f40-a3c6-25a338f77dd1`
- **source:** onboarding
- **slug:** `agriturismo-primo-bacio-it008019b56fluob9s-chiusanico`
- **città:** Chiusanico
- **indirizzo:** Via Monte Pasubio, 8, 18023 Chiusanico IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-primo-bacio-it008019b56fluob9s-chiusanico
- **sito:** http://agriturismoprimobacio.it/
- **Google Maps:** https://maps.google.com/?cid=2171698295654673960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-primo-bacio-it008019b56fluob9s-chiusanico.it.html

### 21. B&B Villa Anna
- **id:** `05f7272c-3d37-4bd3-9e5c-ccde168d8b74`
- **source:** onboarding
- **slug:** `b-b-villa-anna-chiusanico`
- **città:** Chiusanico
- **indirizzo:** STRADA PIANI, 9, 18023 Chiusanico IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-anna-chiusanico
- **sito:** https://www.facebook.com/villa.annatorria/
- **Google Maps:** https://maps.google.com/?cid=18421216764578034208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-anna-chiusanico.it.html

### 22. Albergo Ristorante BELLAVISTA
- **id:** `12ea57ea-1cb5-4d14-b10c-8aabc05c9075`
- **source:** onboarding
- **slug:** `albergo-ristorante-bellavista-chiusi-della-verna`
- **città:** Chiusi della Verna
- **indirizzo:** Viale S. Francesco, 17, 52010 Chiusi della Verna AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-bellavista-chiusi-della-verna
- **sito:** https://www.ristorantealbergo-bellavista.it/
- **Google Maps:** https://maps.google.com/?cid=5762911467684156728&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-bellavista-chiusi-della-verna.it.html

### 23. Da Giovanna
- **id:** `0db06432-4621-4c0a-ae8b-0835e99d41a5`
- **source:** onboarding
- **slug:** `da-giovanna-chiusi-della-verna`
- **città:** Chiusi della Verna
- **indirizzo:** Viale S. Francesco, 33, 52010 Chiusi della Verna AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-giovanna-chiusi-della-verna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4403592571115339190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-giovanna-chiusi-della-verna.it.html

### 24. Il Casotto
- **id:** `51160205-0f6a-489e-a921-aa7f2ac6f56d`
- **source:** onboarding
- **slug:** `il-casotto-chiusi-della-verna`
- **città:** Chiusi della Verna
- **indirizzo:** Localita, Via di Vallebona, 83, 52010 Chiusi della Verna AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-casotto-chiusi-della-verna
- **sito:** http://www.agriturismoilcasotto.com/
- **Google Maps:** https://maps.google.com/?cid=15945187648752232487&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-casotto-chiusi-della-verna.it.html

### 25. Pastor Angelicus - La Verna
- **id:** `3957f6de-13f5-44d6-b4f0-1d252121ffa5`
- **source:** onboarding
- **slug:** `pastor-angelicus-la-verna-chiusi-della-verna`
- **città:** Chiusi della Verna
- **indirizzo:** Viale S. Francesco, 20, 52010 Chiusi della Verna AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pastor-angelicus-la-verna-chiusi-della-verna
- **sito:** https://pastorangelicuslaverna.it/
- **Google Maps:** https://maps.google.com/?cid=17624418044407960828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pastor-angelicus-la-verna-chiusi-della-verna.it.html

### 26. Albergo d'Italia
- **id:** `29a22cd9-e4fc-4c59-878a-022f3d994dfa`
- **source:** onboarding
- **slug:** `albergo-d-italia-chivasso`
- **città:** Chivasso
- **indirizzo:** Piazza Garibaldi, 7, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-d-italia-chivasso
- **sito:** https://www.albergoditalia.com/
- **Google Maps:** https://maps.google.com/?cid=12764768775238486700&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-d-italia-chivasso.it.html

### 27. Bed & Breakfast Regis
- **id:** `bdb76432-6243-4af2-93fd-1b85e891726d`
- **source:** onboarding
- **slug:** `bed-breakfast-regis-bianz`
- **città:** Chivasso
- **indirizzo:** Via Paolo Regis, 9, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-regis-bianz
- **sito:** http://www.regischivasso.com/
- **Google Maps:** https://maps.google.com/?cid=10179463261598901711&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-regis-bianz.it.html

### 28. Hotel Chivasso ex Hotel Ritz
- **id:** `5f83c61d-24d2-4f11-b6e7-ceb783acec25`
- **source:** onboarding
- **slug:** `hotel-chivasso-ex-hotel-ritz-chivasso`
- **città:** Chivasso
- **indirizzo:** V. Roma, 17/f, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-chivasso-ex-hotel-ritz-chivasso
- **sito:** http://www.ritzchivasso.it/
- **Google Maps:** https://maps.google.com/?cid=605043851114988683&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-chivasso-ex-hotel-ritz-chivasso.it.html

### 29. Hotel Europa
- **id:** `49169370-8abf-4f0a-b1b4-c4cc43df379e`
- **source:** onboarding
- **slug:** `hotel-europa-chivasso`
- **città:** Chivasso
- **indirizzo:** Via Lungo Piazza D'Armi, 5, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-europa-chivasso
- **sito:** http://www.hoteleuropachivasso.it/
- **Google Maps:** https://maps.google.com/?cid=18439203766277832164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-europa-chivasso.it.html

### 30. Hotel Fortyfive
- **id:** `db1f2afc-be82-4639-bc09-4060e5771389`
- **source:** onboarding
- **slug:** `hotel-fortyfive-chivasso`
- **città:** Chivasso
- **indirizzo:** Stradale Torino, 40, 10034 Chivasso TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-fortyfive-chivasso
- **sito:** http://www.hotelfortyfive.it/
- **Google Maps:** https://maps.google.com/?cid=6545196026976852107&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-fortyfive-chivasso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

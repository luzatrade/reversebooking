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

## Batch 069 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Locanda il Pomo d'Oro - Ristorante & Pizza
- **id:** `6424f957-2536-48b6-a4c5-163e052b0941`
- **source:** onboarding
- **slug:** `locanda-il-pomo-d-oro-ristorante-pizza-angrogna`
- **città:** Angrogna
- **indirizzo:** Piazza Roma, 3, 10060 Angrogna TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-il-pomo-d-oro-ristorante-pizza-angrogna
- **sito:** http://www.locandailpomodoro.it/
- **Google Maps:** https://maps.google.com/?cid=16234362833523582066&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-il-pomo-d-oro-ristorante-pizza-angrogna.it.html

### 2. Agriturismo Zugarelli
- **id:** `92faa0de-b51c-4b29-9ede-16aba11f5328`
- **source:** onboarding
- **slug:** `agriturismo-zugarelli-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Comunale di S. Francesco, 2590, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zugarelli-anguillara-sabazia
- **sito:** https://www.agriturismozugarelli.it/
- **Google Maps:** https://maps.google.com/?cid=6520954856729904297&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zugarelli-anguillara-sabazia.it.html

### 3. B&B al Vicolo dei Pescatori
- **id:** `633a4af3-cf85-4130-b586-295fab713605`
- **source:** onboarding
- **slug:** `b-b-al-vicolo-dei-pescatori-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Vicolo dei Pescatori,23, 00061 Anguillara Sabazia RM, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-vicolo-dei-pescatori-anguillara-sabazia
- **sito:** http://www.alvicolodeipescatori.com/
- **Google Maps:** https://maps.google.com/?cid=10363821764044210190&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-vicolo-dei-pescatori-anguillara-sabazia.it.html

### 4. B&B La Sosta nel Borgo
- **id:** `43336b5e-4b1f-4c39-8fca-365e532bd917`
- **source:** onboarding
- **slug:** `b-b-la-sosta-nel-borgo-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Roma, 35, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-sosta-nel-borgo-anguillara-sabazia
- **sito:** http://la-sosta-nel-borgo.com.es/
- **Google Maps:** https://maps.google.com/?cid=7307925635293148068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-sosta-nel-borgo-anguillara-sabazia.it.html

### 5. Domus Angularia
- **id:** `147afdd4-a0e3-4243-8aac-984d1ef78f74`
- **source:** onboarding
- **slug:** `domus-angularia-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Piazza del Comune, 7, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-angularia-anguillara-sabazia
- **sito:** http://www.domusangularia.com/
- **Google Maps:** https://maps.google.com/?cid=12984887282015842862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-angularia-anguillara-sabazia.it.html

### 6. Ha Hotel
- **id:** `a6f90a1a-4b5c-4972-9839-c8768d4fd1c6`
- **source:** onboarding
- **slug:** `ha-hotel-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Circumlacuale, 7a, 00062 Lungolago RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ha-hotel-anguillara-sabazia
- **sito:** https://www.hahotel.it/
- **Google Maps:** https://maps.google.com/?cid=15394390831637766945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ha-hotel-anguillara-sabazia.it.html

### 7. Hotel Massimino
- **id:** `74768f47-05c4-4f45-8083-12fc63928aa8`
- **source:** onboarding
- **slug:** `hotel-massimino-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Anguillarese, km 4.200/km 4.200, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-massimino-anguillara-sabazia
- **sito:** http://www.hotelmassimino.com/
- **Google Maps:** https://maps.google.com/?cid=192260582402355277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-massimino-anguillara-sabazia.it.html

### 8. Hotel Ristorante da Righetto
- **id:** `eb89059e-55d7-454e-b0a0-460cfb86d6e6`
- **source:** onboarding
- **slug:** `hotel-ristorante-da-righetto-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Corso Vittorio Emanuele, 70-72-74, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-da-righetto-anguillara-sabazia
- **sito:** http://www.darighetto.it/
- **Google Maps:** https://maps.google.com/?cid=11181826893028999605&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-da-righetto-anguillara-sabazia.it.html

### 9. IL B&B DEL LAGO
- **id:** `bc957fff-d29f-484f-af49-5a6400cbb348`
- **source:** onboarding
- **slug:** `il-b-b-del-lago-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Aloisio Anguillra, 8, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-b-b-del-lago-anguillara-sabazia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14517244773341458386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-b-b-del-lago-anguillara-sabazia.it.html

### 10. Il Postiglione
- **id:** `88762844-af67-433c-a6fd-ef657bb5a20c`
- **source:** onboarding
- **slug:** `il-postiglione-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Cassia Antica, 15, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-postiglione-anguillara-sabazia
- **sito:** http://www.ilpostiglione.it/
- **Google Maps:** https://maps.google.com/?cid=8408877363703632360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-postiglione-anguillara-sabazia.it.html

### 11. La Cannella
- **id:** `75e062e0-f641-4a28-a1ef-497a023b31b5`
- **source:** onboarding
- **slug:** `la-cannella-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via Pisa, 2, 00061 Anguillara Sabazia RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cannella-anguillara-sabazia
- **sito:** http://www.bblacannella.it/
- **Google Maps:** https://maps.google.com/?cid=9502602388582140055&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cannella-anguillara-sabazia.it.html

### 12. Ristorante Albergo Benigni
- **id:** `11fbf7eb-7aee-4bb1-af43-9d71374cfeb0`
- **source:** onboarding
- **slug:** `ristorante-albergo-benigni-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** Via della Vittoria, 13, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-benigni-anguillara-sabazia
- **sito:** https://www.ristorantehotelbenigni.com/
- **Google Maps:** https://maps.google.com/?cid=3975657762881063377&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-benigni-anguillara-sabazia.it.html

### 13. Vallelunga Park Hotel
- **id:** `c0d419ac-ea07-4c7d-8495-65fb009e07c7`
- **source:** onboarding
- **slug:** `vallelunga-park-hotel-anguillara-sabazia`
- **città:** Anguillara Sabazia
- **indirizzo:** di Roma&nbsp, Via della Mola Maggiorana, 2, 00063 Campagnano di Roma RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vallelunga-park-hotel-anguillara-sabazia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13615595635428265348&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vallelunga-park-hotel-anguillara-sabazia.it.html

### 14. Agriturismo Locanda Venezze
- **id:** `359ad46f-390c-4f20-bd73-fe17e8ebedb0`
- **source:** onboarding
- **slug:** `agriturismo-locanda-venezze-anguillara-veneta`
- **città:** Anguillara Veneta
- **indirizzo:** Via Feniletti, 420, 45030 San Martino di Venezze RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-locanda-venezze-anguillara-veneta
- **sito:** http://www.tenutacastelvenezze.it/
- **Google Maps:** https://maps.google.com/?cid=11890455395378673505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-locanda-venezze-anguillara-veneta.it.html

### 15. Aura Dimore ad Arquà Petrarca
- **id:** `777c4b1d-954a-4817-b575-22e60320794f`
- **source:** onboarding
- **slug:** `aura-dimore-ad-arqua-petrarca-anguillara-veneta`
- **città:** Anguillara Veneta
- **indirizzo:** Via Montericco, 7, 35032 Arquà Petrarca PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aura-dimore-ad-arqua-petrarca-anguillara-veneta
- **sito:** https://auradimore.it/
- **Google Maps:** https://maps.google.com/?cid=11826421274521051301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aura-dimore-ad-arqua-petrarca-anguillara-veneta.it.html

### 16. Appartamento73
- **id:** `54bf3892-024c-4c10-b2ca-c74e2b82f833`
- **source:** onboarding
- **slug:** `appartamento73-annicco`
- **città:** Annicco
- **indirizzo:** Via Montegrappa, 32, 26020 Cignone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/appartamento73-annicco
- **sito:** https://appartamento73.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=5323490697473087197&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/appartamento73-annicco.it.html

### 17. Hotel Villa Borghesi
- **id:** `a19e3d36-b02d-46c9-ae2f-e603081b5491`
- **source:** onboarding
- **slug:** `hotel-villa-borghesi-annicco`
- **città:** Annicco
- **indirizzo:** Via Alcide de Gasperi, 17, 26020 Cignone CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-borghesi-annicco
- **sito:** http://www.hotelvillaborghesi.it/
- **Google Maps:** https://maps.google.com/?cid=14755969061783751023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-borghesi-annicco.it.html

### 18. il Poeta Contadino
- **id:** `1cd93d98-8dba-449a-8d40-581335575f20`
- **source:** onboarding
- **slug:** `il-poeta-contadino-annicco`
- **città:** Annicco
- **indirizzo:** Via Mara Maretti Soldi, SP6, 26011 Casalbuttano ed Uniti CR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poeta-contadino-annicco
- **sito:** http://www.poetacontadino.it/
- **Google Maps:** https://maps.google.com/?cid=16167477539897138916&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poeta-contadino-annicco.it.html

### 19. B&B Armonie del Lago
- **id:** `a7c00e2d-ac00-40f8-91a4-5291339668f1`
- **source:** onboarding
- **slug:** `b-b-armonie-del-lago-annone-di-brianza`
- **città:** Annone di Brianza
- **indirizzo:** Via Ponte, 15, 23841 Annone di Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-armonie-del-lago-annone-di-brianza
- **sito:** https://www.armoniedellago.it/
- **Google Maps:** https://maps.google.com/?cid=17932086997830960667&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-armonie-del-lago-annone-di-brianza.it.html

### 20. B&B Villetta San Giorgio
- **id:** `20509a1e-7fc9-4501-9785-8b3671d2ac67`
- **source:** onboarding
- **slug:** `b-b-villetta-san-giorgio-annone-di-brianza`
- **città:** Annone di Brianza
- **indirizzo:** Via Ing. R. Cabella Lattuada, 19, 23841 Annone di Brianza LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villetta-san-giorgio-annone-di-brianza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12010443659017864576&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villetta-san-giorgio-annone-di-brianza.it.html

### 21. Red's Redaelli Hotel
- **id:** `a0ef3ce9-c5a7-422b-bdf4-a7a2253012b9`
- **source:** onboarding
- **slug:** `red-s-redaelli-hotel-annone-di-brianza`
- **città:** Annone di Brianza
- **indirizzo:** Via Don Rinaldo Beretta, 24, 23891 Barzanò LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/red-s-redaelli-hotel-annone-di-brianza
- **sito:** http://www.redshotel.com/
- **Google Maps:** https://maps.google.com/?cid=6864449020534969809&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/red-s-redaelli-hotel-annone-di-brianza.it.html

### 22. Agriturismo Quadrifoglio Relax
- **id:** `89655c05-50eb-46f2-9822-c9a442fd060c`
- **source:** onboarding
- **slug:** `agriturismo-quadrifoglio-relax-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via G. B. Giustinian, 7, 30027 San Donà di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-quadrifoglio-relax-annone-veneto
- **sito:** https://www.agriturismoquadrifogliorelax.com/
- **Google Maps:** https://maps.google.com/?cid=10717934865545964029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-quadrifoglio-relax-annone-veneto.it.html

### 23. Albergo Leon D'Oro
- **id:** `1ade94d9-cdc5-43ff-90b8-2feecf2cdc32`
- **source:** onboarding
- **slug:** `albergo-leon-d-oro-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Roma, 2, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-leon-d-oro-annone-veneto
- **sito:** http://www.leondorohotel.com/
- **Google Maps:** https://maps.google.com/?cid=6670437114203129201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-leon-d-oro-annone-veneto.it.html

### 24. Albergo Ristorante Disarò
- **id:** `544766c0-6186-49c8-a8aa-b3df2bf7073a`
- **source:** onboarding
- **slug:** `albergo-ristorante-disaro-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Riviera Antonio Scarpa, 1, 31045 Motta di Livenza TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-disaro-annone-veneto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7183553445721839899&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-disaro-annone-veneto.it.html

### 25. Base Hotel
- **id:** `2e717a8e-6976-4e23-92b3-3729c09f06c8`
- **source:** onboarding
- **slug:** `base-hotel-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Rialto, 8, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/base-hotel-annone-veneto
- **sito:** http://www.basehotel.it/
- **Google Maps:** https://maps.google.com/?cid=1460234647440164361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/base-hotel-annone-veneto.it.html

### 26. Borgo Stalis Resort
- **id:** `9109aa56-30c5-4f3d-9efe-e7fe19d31456`
- **source:** onboarding
- **slug:** `borgo-stalis-resort-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Stalis, 11, 33079 Sesto al Reghena PN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-stalis-resort-annone-veneto
- **sito:** https://borgostalis.com/
- **Google Maps:** https://maps.google.com/?cid=12714127956906280117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-stalis-resort-annone-veneto.it.html

### 27. Cavallo Hotel
- **id:** `5e8ff0da-eeca-4ed5-9d25-4c08392bfdfe`
- **source:** onboarding
- **slug:** `cavallo-hotel-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Rialto, 24, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cavallo-hotel-annone-veneto
- **sito:** https://noventa.cavallohotels.com/
- **Google Maps:** https://maps.google.com/?cid=3573632216496042527&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cavallo-hotel-annone-veneto.it.html

### 28. Hotel Al Barco
- **id:** `345983ba-1d26-4eb3-a228-139aba34c140`
- **source:** onboarding
- **slug:** `hotel-al-barco-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Morer delle Anime, 4, 30029 Corbolone VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-al-barco-annone-veneto
- **sito:** http://www.hotelalbarco.it/
- **Google Maps:** https://maps.google.com/?cid=1689703878637397536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-al-barco-annone-veneto.it.html

### 29. Hotel Noventa
- **id:** `90665bc7-1542-41a1-93d7-cca1eaa20488`
- **source:** onboarding
- **slug:** `hotel-noventa-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Calnova, 124, 30020 Noventa di Piave VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-noventa-annone-veneto
- **sito:** http://www.noventahotel.it/
- **Google Maps:** https://maps.google.com/?cid=8673793771760922733&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-noventa-annone-veneto.it.html

### 30. Hotel Ristorante Al Gabbiano
- **id:** `49eb12cf-3956-4e41-9daf-92c65eae26c0`
- **source:** onboarding
- **slug:** `hotel-ristorante-al-gabbiano-annone-veneto`
- **città:** Annone Veneto
- **indirizzo:** Via Vittoria, 45, 31047 Levada TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-al-gabbiano-annone-veneto
- **sito:** http://www.algabbiano.it/
- **Google Maps:** https://maps.google.com/?cid=4681299814215473240&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-al-gabbiano-annone-veneto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

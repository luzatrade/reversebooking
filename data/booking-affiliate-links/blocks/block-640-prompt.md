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

## Batch 640 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Casa Vacanze e Ristorante Casa Le Bandite
- **id:** `d92ed75f-d4ea-4383-942e-f3d5972b164e`
- **source:** onboarding
- **slug:** `casa-vacanze-e-ristorante-casa-le-bandite-vernio`
- **città:** Vernio
- **indirizzo:** Fraz. S. Ippolito Bolzano, 189, 59024 Vernio PO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-vacanze-e-ristorante-casa-le-bandite-vernio
- **sito:** http://www.casalebandite.com/
- **Google Maps:** https://maps.google.com/?cid=6304409240923191719&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-vacanze-e-ristorante-casa-le-bandite-vernio.it.html

### 2. L'antico Palazzo
- **id:** `cec1f9f5-5c7d-4fbb-a303-75a4694983ac`
- **source:** onboarding
- **slug:** `l-antico-palazzo-vernole`
- **città:** Vernole
- **indirizzo:** Via Sant'Anna, 5, 73029 Vernole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-antico-palazzo-vernole
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17889617069566431742&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-antico-palazzo-vernole.it.html

### 3. La Petrusa B&B
- **id:** `0f8d33a3-9661-43f5-a3de-37b02cb4af44`
- **source:** onboarding
- **slug:** `la-petrusa-b-b-vernole`
- **città:** Vernole
- **indirizzo:** Strada Provinciale Vernole-Calimera, 73029 Vernole LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-petrusa-b-b-vernole
- **sito:** https://bb-la-petrusa.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=17373293324225211939&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-petrusa-b-b-vernole.it.html

### 4. Agriturismo Le Magnolie
- **id:** `81b28308-18dd-44c2-ba6e-1c7749031b20`
- **source:** onboarding
- **slug:** `agriturismo-le-magnolie-verolanuova`
- **città:** Verolanuova
- **indirizzo:** Cascina Vallate Sera, 31, 25028 Verolanuova BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-magnolie-verolanuova
- **sito:** http://www.le-magnolie.com/
- **Google Maps:** https://maps.google.com/?cid=11932138571010149824&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-magnolie-verolanuova.it.html

### 5. B&B Il Melograno
- **id:** `a9bfc210-ec1c-4d13-8290-a02b9f0ecabe`
- **source:** onboarding
- **slug:** `b-b-il-melograno-veroli`
- **città:** Veroli
- **indirizzo:** Via Umberto I, 36, 03029 Veroli FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-veroli
- **sito:** http://bb-il-melograno.italianeisole.it/
- **Google Maps:** https://maps.google.com/?cid=10507313191662226766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-veroli.it.html

### 6. L'Aia Antica - Ristorante Pizzeria Hotel a Frosinone, Castelmassimo
- **id:** `b3d7a425-6ac2-4d1a-aacc-3b479825c8d3`
- **source:** onboarding
- **slug:** `l-aia-antica-ristorante-pizzeria-hotel-a-frosino-veroli`
- **città:** Veroli
- **indirizzo:** Via Castelmassimo, 435, 03029 Veroli FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aia-antica-ristorante-pizzeria-hotel-a-frosino-veroli
- **sito:** http://www.aiaantica.it/
- **Google Maps:** https://maps.google.com/?cid=17703884262927091270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aia-antica-ristorante-pizzeria-hotel-a-frosino-veroli.it.html

### 7. L'Uliveto - Ristorante,Albergo,Pizzeria,Piscina
- **id:** `293fb1bf-d22e-48e3-b186-821c7c951037`
- **source:** onboarding
- **slug:** `l-uliveto-ristorante-albergo-pizzeria-piscina-veroli`
- **città:** Veroli
- **indirizzo:** Via Colle Capito, 160, 03029 Veroli FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-uliveto-ristorante-albergo-pizzeria-piscina-veroli
- **sito:** http://www.albergouliveto.it/
- **Google Maps:** https://maps.google.com/?cid=17467042013387261603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-uliveto-ristorante-albergo-pizzeria-piscina-veroli.it.html

### 8. Monastero di Sant'Erasmo
- **id:** `e3aa411a-0176-416c-932b-1da3cd4cb3f6`
- **source:** onboarding
- **slug:** `monastero-di-sant-erasmo-veroli`
- **città:** Veroli
- **indirizzo:** Via Giuseppe Garibaldi, 19, 03029 Veroli FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monastero-di-sant-erasmo-veroli
- **sito:** https://www.santerasmoveroli.it/
- **Google Maps:** https://maps.google.com/?cid=12261341917565117340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monastero-di-sant-erasmo-veroli.it.html

### 9. 10 Minutes B&B Bed & Breakfast
- **id:** `c30ce72e-2651-4b38-abbe-87272249c0f3`
- **source:** onboarding
- **slug:** `10-minutes-b-b-bed-breakfast-verona`
- **città:** Verona
- **indirizzo:** Via Giovanni della Casa, 26, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/10-minutes-b-b-bed-breakfast-verona
- **sito:** http://10min.it/
- **Google Maps:** https://maps.google.com/?cid=3994519130341475486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/10-minutes-b-b-bed-breakfast-verona.it.html

### 10. Affittacamere Borgo Roma
- **id:** `cf0b9b68-3235-459e-9105-234c2b555fc3`
- **source:** onboarding
- **slug:** `affittacamere-borgo-roma-verona`
- **città:** Verona
- **indirizzo:** Via Scuderlando, 355, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-borgo-roma-verona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7055352308518829133&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-borgo-roma-verona.it.html

### 11. Affittacamere Borgo Trento - B&B Verona
- **id:** `a0ad741a-db43-4555-a2ac-2d83d6ac7dd1`
- **source:** onboarding
- **slug:** `affittacamere-borgo-trento-b-b-verona-verona`
- **città:** Verona
- **indirizzo:** Via Ippolito Pindemonte, 2/B, 37126 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-borgo-trento-b-b-verona-verona
- **sito:** http://www.affittacamereborgotrento.it/
- **Google Maps:** https://maps.google.com/?cid=14179942473454751137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-borgo-trento-b-b-verona-verona.it.html

### 12. Agriturismo Corte all'Olmo
- **id:** `f77f8ae2-bdd4-4ad4-87eb-95667dc37d72`
- **source:** onboarding
- **slug:** `agriturismo-corte-all-olmo-verona`
- **città:** Verona
- **indirizzo:** Via Belfiore, 248, 37135 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-corte-all-olmo-verona
- **sito:** http://www.corteallolmo.it/
- **Google Maps:** https://maps.google.com/?cid=10556480981915269540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-corte-all-olmo-verona.it.html

### 13. Agriturismo La Perlara - Adults Only ( + 16 )
- **id:** `c24a43e5-58e2-4947-85f0-1352e95b9e77`
- **source:** onboarding
- **slug:** `agriturismo-la-perlara-adults-only-16-verona`
- **città:** Verona
- **indirizzo:** Via Trezzolano, 17, 37141 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-perlara-adults-only-16-verona
- **sito:** https://agriturismolaperlara.com/
- **Google Maps:** https://maps.google.com/?cid=18216854010091442139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-perlara-adults-only-16-verona.it.html

### 14. Albergo Fontana Verona
- **id:** `f53306aa-65a6-4cec-8afc-1ab5aa5f7705`
- **source:** onboarding
- **slug:** `albergo-fontana-verona-verona`
- **città:** Verona
- **indirizzo:** Via Goffredo Mameli, 148, 37124 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-fontana-verona-verona
- **sito:** http://www.albergofontana.com/
- **Google Maps:** https://maps.google.com/?cid=3074106290197702131&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-fontana-verona-verona.it.html

### 15. Albergo Mazzanti
- **id:** `193fb142-5ef4-46e8-bd98-f05c8693aa68`
- **source:** onboarding
- **slug:** `albergo-mazzanti-verona`
- **città:** Verona
- **indirizzo:** via Mazzanti, 6, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-mazzanti-verona
- **sito:** http://www.albergomazzanti.it/
- **Google Maps:** https://maps.google.com/?cid=16035637734564399016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-mazzanti-verona.it.html

### 16. Albergo Trento
- **id:** `3ef92077-1edb-4434-af02-03c395653076`
- **source:** onboarding
- **slug:** `albergo-trento-trento`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 36, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trento-trento
- **sito:** http://www.albergotrento.it/
- **Google Maps:** https://maps.google.com/?cid=2714856091996205762&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trento-trento.it.html

### 17. Alla Riva Camere Verona
- **id:** `b4948a9d-7e25-4358-ba66-ed3e747967dc`
- **source:** onboarding
- **slug:** `alla-riva-camere-verona-verona`
- **città:** Verona
- **indirizzo:** Lungadige Attiraglio, 1, 37124 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-riva-camere-verona-verona
- **sito:** https://www.allarivaverona.it/it
- **Google Maps:** https://maps.google.com/?cid=1155657964968929270&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-riva-camere-verona-verona.it.html

### 18. Ariel Bed & Breakfast Verona
- **id:** `e1c79e31-f898-43b7-9773-ec39bf0f2de7`
- **source:** onboarding
- **slug:** `ariel-bed-breakfast-verona-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 39, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ariel-bed-breakfast-verona-verona
- **sito:** https://www.arielverona.com/
- **Google Maps:** https://maps.google.com/?cid=7777467043949884855&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ariel-bed-breakfast-verona-verona.it.html

### 19. ARK Hotel
- **id:** `72807b6c-cea1-4639-8133-7b2c3cdec893`
- **source:** onboarding
- **slug:** `ark-hotel-verona`
- **città:** Verona
- **indirizzo:** Viale L. dal Cero, 1, 37138 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ark-hotel-verona
- **sito:** http://www.arkhotel.it/
- **Google Maps:** https://maps.google.com/?cid=6750595442354585684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ark-hotel-verona.it.html

### 20. B&B agli Orti
- **id:** `998c41ad-0336-4a02-a59c-3a5736c107d7`
- **source:** onboarding
- **slug:** `b-b-agli-orti-verona`
- **città:** Verona
- **indirizzo:** Via del Carroccio, 2, 37123 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agli-orti-verona
- **sito:** https://www.agliorti.it/
- **Google Maps:** https://maps.google.com/?cid=4508043950167923559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agli-orti-verona.it.html

### 21. B&B al 19
- **id:** `bfdc8998-bd48-4809-a3fd-0c2377cb1429`
- **source:** onboarding
- **slug:** `b-b-al-19-verona`
- **città:** Verona
- **indirizzo:** Stradone S. Fermo, 19, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-19-verona
- **sito:** http://www.al19.it/
- **Google Maps:** https://maps.google.com/?cid=4243793026250582156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-19-verona.it.html

### 22. B&B Alla Casa di Lucia
- **id:** `f645b148-91a2-43bc-a839-c91f347a222b`
- **source:** onboarding
- **slug:** `b-b-alla-casa-di-lucia-verona`
- **città:** Verona
- **indirizzo:** Via Roma, 7, 37121 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-casa-di-lucia-verona
- **sito:** https://www.allacasadilucia.it/
- **Google Maps:** https://maps.google.com/?cid=1286684708019440647&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-casa-di-lucia-verona.it.html

### 23. B&B Cà Monte Mezzano
- **id:** `88687211-e6ed-4c2b-884d-4bf5ccffeea6`
- **source:** onboarding
- **slug:** `b-b-ca-monte-mezzano-verona`
- **città:** Verona
- **indirizzo:** Via trezzolano, 8 A, 37141 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-monte-mezzano-verona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9971971508038866937&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-monte-mezzano-verona.it.html

### 24. B&B Orti di Spagna
- **id:** `c4c4d89d-abda-4b73-aeac-7ab1e98b566b`
- **source:** onboarding
- **slug:** `b-b-orti-di-spagna-verona`
- **città:** Verona
- **indirizzo:** Via Spagna, 2a, 37123 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-orti-di-spagna-verona
- **sito:** https://www.bedandbreakfastortidispagna.it/
- **Google Maps:** https://maps.google.com/?cid=10827821375059445095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-orti-di-spagna-verona.it.html

### 25. B&B Valverde
- **id:** `9953763c-a462-457c-bbd4-d7182674c3bf`
- **source:** onboarding
- **slug:** `b-b-valverde-verona`
- **città:** Verona
- **indirizzo:** Via della Valverde, 9, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-valverde-verona
- **sito:** http://www.bebvalverde.com/
- **Google Maps:** https://maps.google.com/?cid=8272507934893636838&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-valverde-verona.it.html

### 26. B&B Verona Centro
- **id:** `3694d9b0-92b3-4076-9caa-12c470630b93`
- **source:** onboarding
- **slug:** `b-b-verona-centro-verona`
- **città:** Verona
- **indirizzo:** Piazza Martiri della Libertà, 4, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-verona-centro-verona
- **sito:** http://www.bbveronacentro.it/
- **Google Maps:** https://maps.google.com/?cid=12761879744946132961&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-verona-centro-verona.it.html

### 27. Bed & Bra
- **id:** `a567afd1-5eb4-4e6f-8e3b-bea1af7240c6`
- **source:** onboarding
- **slug:** `bed-bra-verona`
- **città:** Verona
- **indirizzo:** Via Dietro Listone, 11, 37121 Verona VR, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-bra-verona
- **sito:** http://www.verooms.it/
- **Google Maps:** https://maps.google.com/?cid=13551657604009259628&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-bra-verona.it.html

### 28. Boutique Hotel Relais colle san pietro
- **id:** `9622dc32-59d8-4ccb-9811-ba1ccabfb932`
- **source:** onboarding
- **slug:** `boutique-hotel-relais-colle-san-pietro-verona`
- **città:** Verona
- **indirizzo:** Vicolo Cieco Zini, 4, 37129 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-relais-colle-san-pietro-verona
- **sito:** http://www.relaiscollesanpietro.com/
- **Google Maps:** https://maps.google.com/?cid=6506163810867264895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-relais-colle-san-pietro-verona.it.html

### 29. Boutique Hotel Scalzi - Adults Only
- **id:** `dc9c594e-45c7-46f3-83b5-f8dee37ca469`
- **source:** onboarding
- **slug:** `boutique-hotel-scalzi-adults-only-verona`
- **città:** Verona
- **indirizzo:** Via Carmelitani Scalzi, 5, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-scalzi-adults-only-verona
- **sito:** http://www.hotelscalzi.it/
- **Google Maps:** https://maps.google.com/?cid=18019555638819728361&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-scalzi-adults-only-verona.it.html

### 30. Boutique Hotel Trieste
- **id:** `02b9a19a-c216-49de-90b0-0e8c35c18f96`
- **source:** onboarding
- **slug:** `boutique-hotel-trieste-verona`
- **città:** Verona
- **indirizzo:** Corso Porta Nuova, 57, 37122 Verona VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-trieste-verona
- **sito:** http://www.hotel-trieste.it/
- **Google Maps:** https://maps.google.com/?cid=157680532046585054&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-trieste-verona.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

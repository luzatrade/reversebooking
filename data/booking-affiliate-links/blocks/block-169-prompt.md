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

## Batch 169 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Borgo Antico Bibbiena
- **id:** `a6d4d73a-20a7-47b1-8277-9eed57557d3a`
- **source:** onboarding
- **slug:** `hotel-borgo-antico-bibbiena-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Cappucci, 2, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-antico-bibbiena-bibbiena
- **sito:** http://www.borgoantico-bibbiena.com/
- **Google Maps:** https://maps.google.com/?cid=3204209615704237229&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-antico-bibbiena-bibbiena.it.html

### 2. Il Giardino Hotel e Ristorante
- **id:** `283c7c4d-c757-43a8-a0a9-84e2c8ccfe32`
- **source:** onboarding
- **slug:** `il-giardino-hotel-e-ristorante-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Piazza Palagi, 2, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giardino-hotel-e-ristorante-bibbiena
- **sito:** https://www.hotelgiardinobibbiena.com/
- **Google Maps:** https://maps.google.com/?cid=12497030159994550128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giardino-hotel-e-ristorante-bibbiena.it.html

### 3. Mike's Apartment
- **id:** `dc6eae27-0730-40d4-b133-f6a64684a203`
- **source:** onboarding
- **slug:** `mike-s-apartment-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via G. Borghi, 71, 52011 Bibbiena AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mike-s-apartment-bibbiena
- **sito:** https://www.airbnb.it/rooms/665852663867922155?guests=1&adults=1&s=67&unique_share_id=6c8e8a38-e210-4286-9ad2-03b22e409886
- **Google Maps:** https://maps.google.com/?cid=14526869159431448143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mike-s-apartment-bibbiena.it.html

### 4. Villa Giulia Fashion B&B
- **id:** `b0e96c96-cbc2-44f7-942c-562541ae075b`
- **source:** onboarding
- **slug:** `villa-giulia-fashion-b-b-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Palmiro Togliatti, 40, 52018 Strada AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-giulia-fashion-b-b-bibbiena
- **sito:** https://www.villagiuliabeb.it/
- **Google Maps:** https://maps.google.com/?cid=3766759131782581101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-giulia-fashion-b-b-bibbiena.it.html

### 5. Villa Le Greti
- **id:** `46afd26e-e5a8-4b70-8e44-4ad08cb23b2d`
- **source:** onboarding
- **slug:** `villa-le-greti-bibbiena`
- **città:** Bibbiena
- **indirizzo:** Via Fiorentina, 52011 Soci AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-le-greti-bibbiena
- **sito:** http://www.legreti.it/
- **Google Maps:** https://maps.google.com/?cid=20689176352842238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-le-greti-bibbiena.it.html

### 6. Agriturismo Il Palazzino B&B
- **id:** `f7d8294b-5394-43aa-b882-ab70da3c5c51`
- **source:** onboarding
- **slug:** `agriturismo-il-palazzino-b-b-bibbona`
- **città:** Bibbona
- **indirizzo:** Loc. Il Palazzino, Via di Bacco, 10, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-palazzino-b-b-bibbona
- **sito:** http://www.ilpalazzino.net/
- **Google Maps:** https://maps.google.com/?cid=14313703736478725463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-palazzino-b-b-bibbona.it.html

### 7. Agriturismo Nonna Stella
- **id:** `7b77f199-dba2-4fc1-9034-76126808ff99`
- **source:** onboarding
- **slug:** `agriturismo-nonna-stella-bibbona`
- **città:** Bibbona
- **indirizzo:** Via Campigliese, 8, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-nonna-stella-bibbona
- **sito:** http://www.nonnastella.it/
- **Google Maps:** https://maps.google.com/?cid=8646595027222524182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-nonna-stella-bibbona.it.html

### 8. Hotel Borgo al Mare
- **id:** `0ee3578d-f40c-45fb-8d84-f9af2b54dadb`
- **source:** onboarding
- **slug:** `hotel-borgo-al-mare-bibbona`
- **città:** Bibbona
- **indirizzo:** Via del Forte, 1, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-borgo-al-mare-bibbona
- **sito:** https://www.borgoalmare.it/
- **Google Maps:** https://maps.google.com/?cid=999284562647121444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-borgo-al-mare-bibbona.it.html

### 9. Hotel Flora
- **id:** `c7dd56cd-cf2b-49ca-9432-728d341f3a18`
- **source:** onboarding
- **slug:** `hotel-flora-bibbona`
- **città:** Bibbona
- **indirizzo:** Via del Mare, 26, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-flora-bibbona
- **sito:** http://www.florahotel.eu/
- **Google Maps:** https://maps.google.com/?cid=199815308849267856&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-flora-bibbona.it.html

### 10. Hotel Nina
- **id:** `0565d0da-a8da-43e2-91fc-2778dd3ecb8b`
- **source:** onboarding
- **slug:** `hotel-nina-bibbona`
- **città:** Bibbona
- **indirizzo:** Via del Forte, 7, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-nina-bibbona
- **sito:** https://www.hotelnina.it/?utm_source=google_maps&utm_medium=organic&utm_campaign=mybusiness
- **Google Maps:** https://maps.google.com/?cid=16586870156359400313&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-nina-bibbona.it.html

### 11. Hotel Paradiso verde
- **id:** `4730e82a-e696-4981-a000-66167d27541f`
- **source:** onboarding
- **slug:** `hotel-paradiso-verde-bibbona`
- **città:** Bibbona
- **indirizzo:** Piazza del Forte, 1, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-paradiso-verde-bibbona
- **sito:** https://www.hotelparadisoverde.it/
- **Google Maps:** https://maps.google.com/?cid=7069839180799306567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-paradiso-verde-bibbona.it.html

### 12. Hotel Riva dei Cavalleggeri
- **id:** `957f7f3f-8ac0-4d5a-8d50-abc92290c07f`
- **source:** onboarding
- **slug:** `hotel-riva-dei-cavalleggeri-bibbona`
- **città:** Bibbona
- **indirizzo:** Via dei Cavalleggeri Nord, 7, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riva-dei-cavalleggeri-bibbona
- **sito:** http://www.cavalleggeri.it/
- **Google Maps:** https://maps.google.com/?cid=5593003034515410463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riva-dei-cavalleggeri-bibbona.it.html

### 13. Hotel Riva Etrusca
- **id:** `e17e4462-c5af-4c58-b03d-da0452a1544e`
- **source:** onboarding
- **slug:** `hotel-riva-etrusca-bibbona`
- **città:** Bibbona
- **indirizzo:** Via dei Melograni, 13, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riva-etrusca-bibbona
- **sito:** https://www.rivaetrusca.it/
- **Google Maps:** https://maps.google.com/?cid=14672654853952498042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riva-etrusca-bibbona.it.html

### 14. Hotiday Marina di Bibbona
- **id:** `9d12715a-ef65-4f26-b0e2-c13f6a571c6e`
- **source:** onboarding
- **slug:** `hotiday-marina-di-bibbona-bibbona`
- **città:** Bibbona
- **indirizzo:** Via dei Cavalleggeri Nord, 3, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotiday-marina-di-bibbona-bibbona
- **sito:** https://hotiday.com/hotels/hotiday-marina-di-bibbona
- **Google Maps:** https://maps.google.com/?cid=3686375413209770224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotiday-marina-di-bibbona-bibbona.it.html

### 15. I Gigli di Mare
- **id:** `8379b8d2-5a79-426b-a33e-cbd9510655ce`
- **source:** onboarding
- **slug:** `i-gigli-di-mare-bibbona`
- **città:** Bibbona
- **indirizzo:** Via del Forte, 8, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/i-gigli-di-mare-bibbona
- **sito:** http://www.igiglidimare.it/
- **Google Maps:** https://maps.google.com/?cid=13665211240872067623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/i-gigli-di-mare-bibbona.it.html

### 16. La Casa nel Borgo
- **id:** `dfa725c4-6190-4826-8232-b3918d77c4a4`
- **source:** onboarding
- **slug:** `la-casa-nel-borgo-bibbona`
- **città:** Bibbona
- **indirizzo:** Via Piave, 24, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-nel-borgo-bibbona
- **sito:** http://www.casanelborgo.com/
- **Google Maps:** https://maps.google.com/?cid=16630265412937238242&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-nel-borgo-bibbona.it.html

### 17. La locanda di villa toscana
- **id:** `cbee0790-1269-44a0-8426-29754a444101`
- **source:** onboarding
- **slug:** `la-locanda-di-villa-toscana-bibbona`
- **città:** Bibbona
- **indirizzo:** Via Vittorio Emanuele, 41, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-villa-toscana-bibbona
- **sito:** http://www.lalocandadivillatoscana.it/
- **Google Maps:** https://maps.google.com/?cid=4887349572729104661&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-villa-toscana-bibbona.it.html

### 18. Locanda dell'Aioncino
- **id:** `ad9a3e69-e492-41f4-9aba-d47366ca8d2c`
- **source:** onboarding
- **slug:** `locanda-dell-aioncino-casale-marittimo`
- **città:** Bibbona
- **indirizzo:** 81, Bibbona, Via Bolgherese, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-dell-aioncino-casale-marittimo
- **sito:** http://www.locandadellaioncino.it/
- **Google Maps:** https://maps.google.com/?cid=11678603906010557759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-dell-aioncino-casale-marittimo.it.html

### 19. Locanda Etrusca
- **id:** `c695f79b-510b-449c-8f1f-25b8bae9f1b8`
- **source:** onboarding
- **slug:** `locanda-etrusca-bibbona`
- **città:** Bibbona
- **indirizzo:** Piazza della Vittoria, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-etrusca-bibbona
- **sito:** http://www.locandaetrusca.it/
- **Google Maps:** https://maps.google.com/?cid=1715054024996390633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-etrusca-bibbona.it.html

### 20. Park Hotel Marinetta - Beach & Spa
- **id:** `73cbdc43-97fd-4397-a22e-c00b85d5c770`
- **source:** onboarding
- **slug:** `park-hotel-marinetta-beach-spa-bibbona`
- **città:** Bibbona
- **indirizzo:** Via dei Cavalleggeri Nord, 3, 57020 Marina di Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/park-hotel-marinetta-beach-spa-bibbona
- **sito:** https://hotelmarinetta.it/?utm_source=google&utm_medium=referral&utm_campaign=PulsanteGMB
- **Google Maps:** https://maps.google.com/?cid=7858754550041913052&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/park-hotel-marinetta-beach-spa-bibbona.it.html

### 21. Poggio Picchio
- **id:** `b2be366b-2c11-4d6d-beb3-3b41773b6f61`
- **source:** onboarding
- **slug:** `poggio-picchio-bibbona`
- **città:** Bibbona
- **indirizzo:** frazione Bibbona, 30, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-picchio-bibbona
- **sito:** http://www.poggiopicchio.it/
- **Google Maps:** https://maps.google.com/?cid=8949786344590206405&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-picchio-bibbona.it.html

### 22. Punti Di Vista B&B Food & Wine Experience
- **id:** `68e70d21-c2a5-4240-8c8c-f9ab75b82480`
- **source:** onboarding
- **slug:** `punti-di-vista-b-b-food-wine-experience-bibbona`
- **città:** Bibbona
- **indirizzo:** Piazza della Vittoria, 10, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/punti-di-vista-b-b-food-wine-experience-bibbona
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12843670401135677692&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/punti-di-vista-b-b-food-wine-experience-bibbona.it.html

### 23. Relais Sant'Elena | Relais di Charme, Vacanze Bibbona Toscana
- **id:** `b437c6fa-5787-4c8c-be89-2c34cd8454a1`
- **source:** onboarding
- **slug:** `relais-sant-elena-relais-di-charme-vacanze-bibbo-bibbona`
- **città:** Bibbona
- **indirizzo:** Via Vicinale di Campo di Sasso, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-sant-elena-relais-di-charme-vacanze-bibbo-bibbona
- **sito:** https://www.relaissantelena.it/
- **Google Maps:** https://maps.google.com/?cid=4377848030446974202&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-sant-elena-relais-di-charme-vacanze-bibbo-bibbona.it.html

### 24. Residenza d'Epoca CAVALIERE Romantic Rooms near BOLGHERI
- **id:** `3473949e-29ac-4204-b392-2b7c2fd74b06`
- **source:** onboarding
- **slug:** `residenza-d-epoca-cavaliere-romantic-rooms-near-bibbona`
- **città:** Bibbona
- **indirizzo:** Via Vittorio Emanuele, 60, 57020 Bibbona LI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-d-epoca-cavaliere-romantic-rooms-near-bibbona
- **sito:** https://www.cavaliere-bibbona.com/
- **Google Maps:** https://maps.google.com/?cid=4402038210366622150&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-d-epoca-cavaliere-romantic-rooms-near-bibbona.it.html

### 25. Agriturismo Cascina San Nazario Remband - Bibiana
- **id:** `873ce0eb-2df2-4249-8816-599e93c8f291`
- **source:** onboarding
- **slug:** `agriturismo-cascina-san-nazario-remband-bibiana-bibiana`
- **città:** Bibiana
- **indirizzo:** Via della Libertà, 17, 10060 Bibiana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-san-nazario-remband-bibiana-bibiana
- **sito:** http://www.agriturismocascinasannazario.com/
- **Google Maps:** https://maps.google.com/?cid=16132253276124105001&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-san-nazario-remband-bibiana-bibiana.it.html

### 26. Cascina la Demilana
- **id:** `06ba5c8a-7490-43a3-866e-3e9c1a803e55`
- **source:** onboarding
- **slug:** `cascina-la-demilana-bibiana`
- **città:** Bibiana
- **indirizzo:** Via Pellengo, 7, 10060 Bibiana TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-la-demilana-bibiana
- **sito:** https://hotellone.eu/cascina-la-demilana-bibiana
- **Google Maps:** https://maps.google.com/?cid=7454335412496097938&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-la-demilana-bibiana.it.html

### 27. Affittacamere "La Torre"
- **id:** `74430d84-1fc6-4603-abe6-beb47bb460f9`
- **source:** onboarding
- **slug:** `affittacamere-la-torre-biccari`
- **città:** Biccari
- **indirizzo:** Via Roma, 45, 71032 Biccari FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-torre-biccari
- **sito:** https://www.booking.com/hotel/it/bed-and-breakfast-la-torre.it.html
- **Google Maps:** https://maps.google.com/?cid=17417931426206750897&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-torre-biccari.it.html

### 28. B&B Agorà
- **id:** `7960f13f-ffd9-4b4f-9965-ff6e570fc699`
- **source:** onboarding
- **slug:** `b-b-agora-biccari`
- **città:** Biccari
- **indirizzo:** Via Madonna delle Grazie, Piazza Giacomo Matteotti, 106, 71032 Biccari FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-agora-biccari
- **sito:** https://smarthotelstay.com/b-b-agora-biccari/
- **Google Maps:** https://maps.google.com/?cid=7655511836782998011&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-agora-biccari.it.html

### 29. Bubble Room sul Tetto della Puglia
- **id:** `63b40d8d-7786-405a-866a-7c8699be3645`
- **source:** onboarding
- **slug:** `bubble-room-sul-tetto-della-puglia-biccari`
- **città:** Biccari
- **indirizzo:** Lago Pescara, 71032 Biccari FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bubble-room-sul-tetto-della-puglia-biccari
- **sito:** https://www.booking.com/hotel/it/bubble-room-sul-tetto-della-puglia.it.html
- **Google Maps:** https://maps.google.com/?cid=12749922990154495109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bubble-room-sul-tetto-della-puglia-biccari.it.html

### 30. Suite del Lago_LuxuryRoom
- **id:** `91bf42d2-a25f-43f4-afa6-2087225dfa52`
- **source:** onboarding
- **slug:** `suite-del-lago-luxuryroom-biccari`
- **città:** Biccari
- **indirizzo:** Via Salita Annunziata, 38, 71032 Biccari FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-del-lago-luxuryroom-biccari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3983518083470024532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-del-lago-luxuryroom-biccari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

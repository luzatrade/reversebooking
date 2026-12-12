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

## Batch 206 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Centrale
- **id:** `ea07e239-13e4-4183-b433-f65e82ed1c58`
- **source:** onboarding
- **slug:** `hotel-centrale-bova`
- **città:** Bova
- **indirizzo:** Piazza Mangeruca, 22, 89050 Gambarie RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-centrale-bova
- **sito:** http://www.hotelcentrale.net/
- **Google Maps:** https://maps.google.com/?cid=4958839720928108976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-centrale-bova.it.html

### 2. Hotel Tito Serranò
- **id:** `6e8241bf-db33-408e-96ce-ce1b2a584d7e`
- **source:** onboarding
- **slug:** `hotel-tito-serrano-bova`
- **città:** Bova
- **indirizzo:** Via Nazionale, 98, 89063 Melito di Porto Salvo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tito-serrano-bova
- **sito:** https://www.hotelserrano.it/
- **Google Maps:** https://maps.google.com/?cid=7470105540090751143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tito-serrano-bova.it.html

### 3. Il Sestante B&B Condofuri RC
- **id:** `5e9a5451-9f0a-449f-b0c5-8fcc602088c5`
- **source:** onboarding
- **slug:** `il-sestante-b-b-condofuri-rc-bova`
- **città:** Bova
- **indirizzo:** Condofuri Marina Via Lungomare località Straci, 89030 Condofuri Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sestante-b-b-condofuri-rc-bova
- **sito:** https://www.bed-and-breakfast.it/it/calabria/il-sestante-bb-condofuri/52452?refresh
- **Google Maps:** https://maps.google.com/?cid=7453866225039519507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sestante-b-b-condofuri-rc-bova.it.html

### 4. Kalos B&B
- **id:** `815faf5a-fbaa-49cc-afe2-9500f6a8166a`
- **source:** onboarding
- **slug:** `kalos-b-b-bova`
- **città:** Bova
- **indirizzo:** Via S. Costantino, 15, 89033 Bova RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/kalos-b-b-bova
- **sito:** https://www.bb-kalos.it/it/sito/la-nostre-camere
- **Google Maps:** https://maps.google.com/?cid=17959393334884049691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/kalos-b-b-bova.it.html

### 5. La Casa Di Giorgia
- **id:** `26fd8dd8-f636-49fc-a350-3dd04aa7b61f`
- **source:** onboarding
- **slug:** `la-casa-di-giorgia-bova`
- **città:** Bova
- **indirizzo:** Via Placa, 150, 89133 Mosorrofa RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-giorgia-bova
- **sito:** https://la-casa-di-giorgia.italiacongusto.top/
- **Google Maps:** https://maps.google.com/?cid=9653116569384980852&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-giorgia-bova.it.html

### 6. Agriturismo RioRosa
- **id:** `78e39a2c-977d-454a-8fc9-9fc64e0cf6d6`
- **source:** onboarding
- **slug:** `agriturismo-riorosa-bova-marina`
- **città:** Bova Marina
- **indirizzo:** 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-riorosa-bova-marina
- **sito:** http://agriturismoriorosa.com.es/
- **Google Maps:** https://maps.google.com/?cid=17486976084250868845&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-riorosa-bova-marina.it.html

### 7. B&B A un passo dal mare
- **id:** `305f3d5c-1359-456c-8ea8-8d1e7aa6b835`
- **source:** onboarding
- **slug:** `b-b-a-un-passo-dal-mare-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Via Romanda, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-un-passo-dal-mare-bova-marina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2081937458659100969&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-un-passo-dal-mare-bova-marina.it.html

### 8. B&B Shalom
- **id:** `807bae69-8dd5-46b0-b002-c85777f6dee6`
- **source:** onboarding
- **slug:** `b-b-shalom-bova-marina`
- **città:** Bova Marina
- **indirizzo:** S.da Statale 106 Jonica, 14, 89030 Condofuri Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-shalom-bova-marina
- **sito:** https://hotelit.cyou/shalom-place-h4kzaq
- **Google Maps:** https://maps.google.com/?cid=13146810105347246354&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-shalom-bova-marina.it.html

### 9. B&B Villa delle Rose - Bova Marina - Reggio Calabria
- **id:** `9b2826af-e01b-4dc7-b30c-fef2cf99b1a7`
- **source:** onboarding
- **slug:** `b-b-villa-delle-rose-bova-marina-reggio-calabria-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Contrada Monoscalco, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-delle-rose-bova-marina-reggio-calabria-bova-marina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13697275924335760818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-delle-rose-bova-marina-reggio-calabria-bova-marina.it.html

### 10. Camping Hotel La Zagara e Lido caribe
- **id:** `79fbe449-331d-40ca-b7b0-37f27d174a4f`
- **source:** onboarding
- **slug:** `camping-hotel-la-zagara-e-lido-caribe-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Via Lungomare dei Mille, 148, 89063 Melito di Porto Salvo RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camping-hotel-la-zagara-e-lido-caribe-bova-marina
- **sito:** http://www.hotellazagara.it/
- **Google Maps:** https://maps.google.com/?cid=4340129284952763265&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camping-hotel-la-zagara-e-lido-caribe-bova-marina.it.html

### 11. Didimos Resort
- **id:** `c1036d76-0521-435a-8fa9-97f021f29b4b`
- **source:** onboarding
- **slug:** `didimos-resort-bova-marina`
- **città:** Bova Marina
- **indirizzo:** 37.938297, 15.708566, 89064 Saline Joniche RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/didimos-resort-bova-marina
- **sito:** http://www.lesalineresort.com/
- **Google Maps:** https://maps.google.com/?cid=15078603032609205634&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/didimos-resort-bova-marina.it.html

### 12. Hotel Il Girasole
- **id:** `a626e807-7ca4-4901-a705-b51526ae2148`
- **source:** onboarding
- **slug:** `hotel-il-girasole-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Via Marina, 64, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-girasole-bova-marina
- **sito:** http://www.hotelilgirasole.it/
- **Google Maps:** https://maps.google.com/?cid=6321288502604323881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-girasole-bova-marina.it.html

### 13. Jammin Village
- **id:** `1358dbe4-2b2d-467f-a69b-90e09d4eeac8`
- **source:** onboarding
- **slug:** `jammin-village-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Lungomare, 89030 Condofuri Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/jammin-village-bova-marina
- **sito:** http://www.villaggiojammin.it/
- **Google Maps:** https://maps.google.com/?cid=4075154977255208285&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/jammin-village-bova-marina.it.html

### 14. Una Finestra Sul Mare
- **id:** `8a4869e6-92b9-478e-9e5e-2afd6c300f4f`
- **source:** onboarding
- **slug:** `una-finestra-sul-mare-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Contrada Gruda, 5, 89038 Gruda RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/una-finestra-sul-mare-bova-marina
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15831288999526354837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/una-finestra-sul-mare-bova-marina.it.html

### 15. Villa Orlando
- **id:** `3acb5479-69cd-4514-b672-fcc2c4b90a31`
- **source:** onboarding
- **slug:** `villa-orlando-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Lardica-camilluso, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-orlando-bova-marina
- **sito:** https://alistraveltips.com/villa-orlando-bova-marina-italy
- **Google Maps:** https://maps.google.com/?cid=2881734046676686462&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-orlando-bova-marina.it.html

### 16. Villa Tripepi
- **id:** `4c745898-e6e2-477e-a487-7c94817f4117`
- **source:** onboarding
- **slug:** `villa-tripepi-bova-marina`
- **città:** Bova Marina
- **indirizzo:** Via Marina, 12, 89035 Bova Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-tripepi-bova-marina
- **sito:** https://www.booking.com/Share-lAA91Q
- **Google Maps:** https://maps.google.com/?cid=14879994129372742002&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-tripepi-bova-marina.it.html

### 17. Afrodite Boutique Hotel
- **id:** `ff3f0eb4-d120-4464-a5ea-77be6272d7fc`
- **source:** onboarding
- **slug:** `afrodite-boutique-hotel-bovalino`
- **città:** Bovalino
- **indirizzo:** Via Aldo Moro, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/afrodite-boutique-hotel-bovalino
- **sito:** https://www.afroditeboutiquehotel.it/
- **Google Maps:** https://maps.google.com/?cid=3159813411195537045&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/afrodite-boutique-hotel-bovalino.it.html

### 18. AGRITURISMO L'IMPERO ROMANO
- **id:** `d6f39917-4dcb-48a6-874d-760fb403aeb0`
- **source:** onboarding
- **slug:** `agriturismo-l-impero-romano-bovalino`
- **città:** Bovalino
- **indirizzo:** Contrada Cavuria, 137, 89040 Cavuria RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-l-impero-romano-bovalino
- **sito:** http://www.agriturismolimperoromano.com/
- **Google Maps:** https://maps.google.com/?cid=13863114274991289653&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-l-impero-romano-bovalino.it.html

### 19. Alla Casa Vecchia
- **id:** `6eb4281f-399d-4b81-9ec6-e44f2d2e7ad8`
- **source:** onboarding
- **slug:** `alla-casa-vecchia-bovalino`
- **città:** Bovalino
- **indirizzo:** Corso Umberto, 299, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-casa-vecchia-bovalino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14648454578838549495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-casa-vecchia-bovalino.it.html

### 20. B&B Rosa di Calabria
- **id:** `2f109071-da4a-4ffc-90d3-ef46dc755ef1`
- **source:** onboarding
- **slug:** `b-b-rosa-di-calabria-bovalino`
- **città:** Bovalino
- **indirizzo:** SP2, 21, Via Vecchia Mulattiera, 3, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-rosa-di-calabria-bovalino
- **sito:** https://alisastraveltips.com/rosa-di-calabria-italy
- **Google Maps:** https://maps.google.com/?cid=9429299232533584468&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-rosa-di-calabria-bovalino.it.html

### 21. Bed & Breakfast "Casa dei Gelsomini"
- **id:** `31c3013d-b419-439e-9b57-1b01abc86ef6`
- **source:** onboarding
- **slug:** `bed-breakfast-casa-dei-gelsomini-bovalino`
- **città:** Bovalino
- **indirizzo:** Via Regina Elena, 38, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-casa-dei-gelsomini-bovalino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13945975771743695664&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-casa-dei-gelsomini-bovalino.it.html

### 22. Bed & Breakfast "La Casa di Anna"
- **id:** `f5edece3-d6db-4712-9be1-683b8d45b246`
- **source:** onboarding
- **slug:** `bed-breakfast-la-casa-di-anna-bovalino`
- **città:** Bovalino
- **indirizzo:** Via Antonino Campolo s.n.c. (ex Via Nuova Venti s.n, c, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-la-casa-di-anna-bovalino
- **sito:** http://www.lacasadianna.net/
- **Google Maps:** https://maps.google.com/?cid=18150448141898973427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-la-casa-di-anna-bovalino.it.html

### 23. Il Vicoletto B&B
- **id:** `948c0941-1e24-482c-8f6f-dd56a82c8c9c`
- **source:** onboarding
- **slug:** `il-vicoletto-b-b-bovalino`
- **città:** Bovalino
- **indirizzo:** Corso Umberto I, 198, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-vicoletto-b-b-bovalino
- **sito:** https://ilvicoletto.eu/
- **Google Maps:** https://maps.google.com/?cid=5296800492286095561&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-vicoletto-b-b-bovalino.it.html

### 24. maraneri rooms
- **id:** `7836f3c8-7226-4a76-9b18-a8c6a0621608`
- **source:** onboarding
- **slug:** `maraneri-rooms-bovalino`
- **città:** Bovalino
- **indirizzo:** Via Papa Giovanni XXIII, 13, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maraneri-rooms-bovalino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13762006257107175288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maraneri-rooms-bovalino.it.html

### 25. Ristorante Hotel Villa Denise
- **id:** `6ceab0f2-ea99-42a4-9d42-1795bde80f5d`
- **source:** onboarding
- **slug:** `ristorante-hotel-villa-denise-bovalino`
- **città:** Bovalino
- **indirizzo:** ss106, km85, S.da Statale 106 Jonica, km85, 89034 Bovalino RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-villa-denise-bovalino
- **sito:** https://www.facebook.com/Villa-Denise-1970981726468767/
- **Google Maps:** https://maps.google.com/?cid=11263282595737701082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-villa-denise-bovalino.it.html

### 26. Villa Marina di Fondaco Vecchio
- **id:** `eb61d5cd-07bb-4feb-a9d1-2a328b0a7633`
- **source:** onboarding
- **slug:** `villa-marina-di-fondaco-vecchio-bovalino`
- **città:** Bovalino
- **indirizzo:** Via Fondaco Vecchio, 22, 89034 Bovalino Marina RC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-marina-di-fondaco-vecchio-bovalino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5988272081197299837&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-marina-di-fondaco-vecchio-bovalino.it.html

### 27. Albergo Trieste Boves
- **id:** `83428f33-bd62-46e1-8674-afed84f63112`
- **source:** onboarding
- **slug:** `albergo-trieste-boves-boves`
- **città:** Boves
- **indirizzo:** Corso Trieste, 33, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-trieste-boves-boves
- **sito:** http://www.albergotrieste-boves.eu/
- **Google Maps:** https://maps.google.com/?cid=3200620230034528660&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-trieste-boves-boves.it.html

### 28. B&B Alla Borgata
- **id:** `c72a94b9-8283-4d9d-b8d5-2bb60c7313c0`
- **source:** onboarding
- **slug:** `b-b-alla-borgata-boves`
- **città:** Boves
- **indirizzo:** Via Rosbella, 9, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alla-borgata-boves
- **sito:** http://www.allaborgata.it/
- **Google Maps:** https://maps.google.com/?cid=594447496008155452&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alla-borgata-boves.it.html

### 29. B&B La Bisimauda
- **id:** `e0238d1e-c726-4611-91c1-492bda7165e7`
- **source:** onboarding
- **slug:** `b-b-la-bisimauda-boves`
- **città:** Boves
- **indirizzo:** Via Cuneo, 87, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-bisimauda-boves
- **sito:** http://www.labisimauda.it/
- **Google Maps:** https://maps.google.com/?cid=5488388878959580384&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-bisimauda-boves.it.html

### 30. B&B La Casa Arancione - Camere & Charme CIN IT004028C2S6F8UZHQ
- **id:** `da17a1c7-715f-4a7d-b199-19d061458d0f`
- **source:** onboarding
- **slug:** `b-b-la-casa-arancione-camere-charme-cin-it004028-boves`
- **città:** Boves
- **indirizzo:** Via Peveragno, 13, 12012 Boves CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-arancione-camere-charme-cin-it004028-boves
- **sito:** http://www.lacasaarancione.it/
- **Google Maps:** https://maps.google.com/?cid=11710141573548068740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-arancione-camere-charme-cin-it004028-boves.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

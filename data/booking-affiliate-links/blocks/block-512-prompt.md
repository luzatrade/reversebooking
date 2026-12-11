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

## Batch 512 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Grotte Ristorante Pizzeria
- **id:** `548e0176-5efc-4046-9439-553525639190`
- **source:** onboarding
- **slug:** `hotel-grotte-ristorante-pizzeria-patti`
- **città:** Patti
- **indirizzo:** Via Grotte, 5, 98066 Patti ME
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grotte-ristorante-pizzeria-patti
- **sito:** http://www.hotelgrotte.com/
- **Google Maps:** https://maps.google.com/?cid=11273598037263119161&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grotte-ristorante-pizzeria-patti.it.html

### 2. Locanda La Rosa di Sanna Fabiano
- **id:** `94857634-2a76-42cc-9d76-335a6891b6e7`
- **source:** onboarding
- **slug:** `locanda-la-rosa-di-sanna-fabiano-albagiara`
- **città:** Pauli Arbarei
- **indirizzo:** Via S. Agostino, 27, 09020 Pauli Arbarei VS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-la-rosa-di-sanna-fabiano-albagiara
- **sito:** http://www.locandalarosa.it/
- **Google Maps:** https://maps.google.com/?cid=11092659269459437729&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-la-rosa-di-sanna-fabiano-albagiara.it.html

### 3. B&B Il Melograno Paulilatino
- **id:** `535ad26b-96b1-4637-a87c-d16df666b462`
- **source:** onboarding
- **slug:** `b-b-il-melograno-paulilatino-paulilatino`
- **città:** Paulilatino
- **indirizzo:** Via Giovanni Caboto, 1/a, 09070 Paulilatino OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-melograno-paulilatino-paulilatino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8076359100218522695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-melograno-paulilatino-paulilatino.it.html

### 4. Bisos ospitalità diffusa ecosostenibile
- **id:** `08147e27-1816-4a8b-aae9-97fd5bccb0a7`
- **source:** onboarding
- **slug:** `bisos-ospitalita-diffusa-ecosostenibile-paulilatino`
- **città:** Paulilatino
- **indirizzo:** Via Roma, 1, 09070 Paulilatino OR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bisos-ospitalita-diffusa-ecosostenibile-paulilatino
- **sito:** https://www.bisos.it/
- **Google Maps:** https://maps.google.com/?cid=7796385518861096315&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bisos-ospitalita-diffusa-ecosostenibile-paulilatino.it.html

### 5. Il Quadrifoglio
- **id:** `28fe9351-4097-45d2-ab70-4c19485da89a`
- **source:** onboarding
- **slug:** `il-quadrifoglio-pavarolo`
- **città:** Pavarolo
- **indirizzo:** Via Quadrifoglio, 2, 10020 Pavarolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-quadrifoglio-pavarolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12548713714121870030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-quadrifoglio-pavarolo.it.html

### 6. Agriturismo Cascina Bonpiumazzo
- **id:** `09494a94-7a57-47bf-a18e-579f91957a0f`
- **source:** onboarding
- **slug:** `agriturismo-cascina-bonpiumazzo-pavia`
- **città:** Pavia
- **indirizzo:** Str. Cascina Bompiumazzo, 250, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-bonpiumazzo-pavia
- **sito:** http://risopavia.it/
- **Google Maps:** https://maps.google.com/?cid=18028175934638951883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-bonpiumazzo-pavia.it.html

### 7. Agriturismo Cascina Mora
- **id:** `06209d58-e719-4d17-807d-0e291e902c77`
- **source:** onboarding
- **slug:** `agriturismo-cascina-mora-pavia`
- **città:** Pavia
- **indirizzo:** Str. Cascina Mora, 800, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-mora-pavia
- **sito:** https://www.cascinamora.it/
- **Google Maps:** https://maps.google.com/?cid=3274737816432429227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-mora-pavia.it.html

### 8. B&B Amaca - affitti brevi
- **id:** `03708690-138d-44b7-858f-b756ca0cfb82`
- **source:** onboarding
- **slug:** `b-b-amaca-affitti-brevi-pavia`
- **città:** Pavia
- **indirizzo:** Via Alessandro Brambilla, 90, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amaca-affitti-brevi-pavia
- **sito:** http://www.bnbpavia.com/
- **Google Maps:** https://maps.google.com/?cid=8726158944883722359&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amaca-affitti-brevi-pavia.it.html

### 9. B&B Castellani
- **id:** `470e4b0e-141c-4427-a423-e0deef501699`
- **source:** onboarding
- **slug:** `b-b-castellani-pavia`
- **città:** Pavia
- **indirizzo:** Via Giacomo Parodi, 11, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-castellani-pavia
- **sito:** http://www.bbcastellani.it/
- **Google Maps:** https://maps.google.com/?cid=3267016862931958880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-castellani-pavia.it.html

### 10. Cascina Marzana
- **id:** `7b26ff15-da0d-4e99-86e0-51cf4fb277ff`
- **source:** onboarding
- **slug:** `cascina-marzana-pavia`
- **città:** Pavia
- **indirizzo:** Cascina Marzana, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-marzana-pavia
- **sito:** http://www.cascinamarzana.it/
- **Google Maps:** https://maps.google.com/?cid=2693346224643156581&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-marzana-pavia.it.html

### 11. Cascina Scova Resort
- **id:** `e666e2e8-0ad4-460c-80b8-17f9cf4c22b5`
- **source:** onboarding
- **slug:** `cascina-scova-resort-pavia`
- **città:** Pavia
- **indirizzo:** Via Vallone, 18, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-scova-resort-pavia
- **sito:** http://www.cascinascova.com/
- **Google Maps:** https://maps.google.com/?cid=17951715696708486426&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-scova-resort-pavia.it.html

### 12. Guest House Maiocchi
- **id:** `6e8c4890-2eb7-4f35-89d9-0f6846c54fac`
- **source:** onboarding
- **slug:** `guest-house-maiocchi-pavia`
- **città:** Pavia
- **indirizzo:** Viale Camillo Golgi, 42, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-maiocchi-pavia
- **sito:** http://www.guesthousemaiocchi.it/
- **Google Maps:** https://maps.google.com/?cid=8195098781846039358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-maiocchi-pavia.it.html

### 13. Hotel Aurora
- **id:** `ce2ef1b6-c7fa-4454-965c-1cc98effb51b`
- **source:** onboarding
- **slug:** `hotel-aurora-pavia`
- **città:** Pavia
- **indirizzo:** Viale Vittorio Emanuele II, 25, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-aurora-pavia
- **sito:** http://www.hotel-aurora.eu/
- **Google Maps:** https://maps.google.com/?cid=8633841602811032266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-aurora-pavia.it.html

### 14. Hotel Moderno Pavia
- **id:** `384b97d1-8d9f-4770-aecd-602f53a10bfc`
- **source:** onboarding
- **slug:** `hotel-moderno-pavia-pavia`
- **città:** Pavia
- **indirizzo:** Viale Vittorio Emanuele II, 41, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-moderno-pavia-pavia
- **sito:** http://www.hotelmoderno.it/
- **Google Maps:** https://maps.google.com/?cid=162053889373223880&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-moderno-pavia-pavia.it.html

### 15. Locanda della Stazione
- **id:** `777b4377-5064-4b5d-892c-9077c26f63f3`
- **source:** onboarding
- **slug:** `locanda-della-stazione-pavia`
- **città:** Pavia
- **indirizzo:** Viale Vittorio Emanuele II, 14, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-della-stazione-pavia
- **sito:** https://locanda-della-stazione.italyexperience.top/
- **Google Maps:** https://maps.google.com/?cid=18378389912188643109&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-della-stazione-pavia.it.html

### 16. Pavia Ostello
- **id:** `aa17ceb9-b5b9-413d-a39b-09bf7a0f9b45`
- **source:** onboarding
- **slug:** `pavia-ostello-pavia`
- **città:** Pavia
- **indirizzo:** Via Brenta, 3, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pavia-ostello-pavia
- **sito:** http://www.paviaostello.it/
- **Google Maps:** https://maps.google.com/?cid=15033248042847416678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pavia-ostello-pavia.it.html

### 17. Paviaaffittacamere affittacamere
- **id:** `1663d005-dc38-4aa8-9513-29e4da85abb3`
- **source:** onboarding
- **slug:** `paviaaffittacamere-affittacamere-pavia`
- **città:** Pavia
- **indirizzo:** Via Giovanni Rasori, 1, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/paviaaffittacamere-affittacamere-pavia
- **sito:** http://www.paviaaffittacamere.it/
- **Google Maps:** https://maps.google.com/?cid=808833441635616787&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/paviaaffittacamere-affittacamere-pavia.it.html

### 18. Rooms of Love
- **id:** `b5a54a17-7b8f-4b71-baee-b92c35424e01`
- **source:** onboarding
- **slug:** `rooms-of-love-pavia`
- **città:** Pavia
- **indirizzo:** Viale Camillo Golgi, 40, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rooms-of-love-pavia
- **sito:** http://www.affittacamerepavia.com/
- **Google Maps:** https://maps.google.com/?cid=8251915988816205914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rooms-of-love-pavia.it.html

### 19. UniHo Hostel
- **id:** `38b0779f-9dd1-4396-b1a1-d1b2cef88542`
- **source:** onboarding
- **slug:** `uniho-hostel-pavia`
- **città:** Pavia
- **indirizzo:** Via Lombroso, 15, 27100 Pavia PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/uniho-hostel-pavia
- **sito:** https://www.uniho.it/
- **Google Maps:** https://maps.google.com/?cid=17971606321499901612&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/uniho-hostel-pavia.it.html

### 20. B&B sotto le mura
- **id:** `53400ba1-8193-4f11-9403-55eb681048c2`
- **source:** onboarding
- **slug:** `b-b-sotto-le-mura-pavone-canavese`
- **città:** Pavone Canavese
- **indirizzo:** Via Giuseppe Quilico, N 44, 10018 Pavone Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sotto-le-mura-pavone-canavese
- **sito:** https://recommendedbyeli.com/b-amp-b-sotto-le-mura-italy
- **Google Maps:** https://maps.google.com/?cid=2573959845157408435&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sotto-le-mura-pavone-canavese.it.html

### 21. Castello di Pavone
- **id:** `f713a13d-4f67-431b-a8b8-5886ff80e388`
- **source:** onboarding
- **slug:** `castello-di-pavone-pavone-canavese`
- **città:** Pavone Canavese
- **indirizzo:** Via Dietro Castello, 10018 Pavone Canavese TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-pavone-pavone-canavese
- **sito:** http://www.castellodipavone.com/
- **Google Maps:** https://maps.google.com/?cid=2649907048038153254&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-pavone-pavone-canavese.it.html

### 22. Agriturismo Podere Chiasso Gherardo
- **id:** `ed6102c8-1f2b-468c-b881-229e8b9e653a`
- **source:** onboarding
- **slug:** `agriturismo-podere-chiasso-gherardo-peccioli`
- **città:** Peccioli
- **indirizzo:** Via S. Sebastiano, 50, 56037 Peccioli PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-chiasso-gherardo-peccioli
- **sito:** http://peccioli.com.es/
- **Google Maps:** https://maps.google.com/?cid=6084276003242260813&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-chiasso-gherardo-peccioli.it.html

### 23. Dimora Villa Ricci
- **id:** `713d198d-ce02-464c-ae4c-ebd0f3fc81f9`
- **source:** onboarding
- **slug:** `dimora-villa-ricci-pedaso`
- **città:** Pedaso
- **indirizzo:** Via Guglielmo Marconi, 20, 63827 Pedaso FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-villa-ricci-pedaso
- **sito:** http://www.dimoravillaricci.it/
- **Google Maps:** https://maps.google.com/?cid=11131308933343109499&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-villa-ricci-pedaso.it.html

### 24. Hotel Cormorano
- **id:** `72c27906-50f4-45da-b81c-5eb7b4c6df05`
- **source:** onboarding
- **slug:** `hotel-cormorano-pedaso`
- **città:** Pedaso
- **indirizzo:** Via Giacomo Matteotti, 26, 63827 Pedaso FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cormorano-pedaso
- **sito:** https://cormoranohotel.it/
- **Google Maps:** https://maps.google.com/?cid=15855078120721278613&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cormorano-pedaso.it.html

### 25. Hotel ristorante Valdaso
- **id:** `102259e3-970f-45c5-b215-f5f7619c1eec`
- **source:** onboarding
- **slug:** `hotel-ristorante-valdaso-pedaso`
- **città:** Pedaso
- **indirizzo:** Via Papa Giovanni XXIII, 22, 63827 Pedaso FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-valdaso-pedaso
- **sito:** http://www.fata.it/
- **Google Maps:** https://maps.google.com/?cid=7355303978026090942&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-valdaso-pedaso.it.html

### 26. Vista d'aMare
- **id:** `c0a1fb7e-bcc1-482d-aab9-7e0c10dc7295`
- **source:** onboarding
- **slug:** `vista-d-amare-pedaso`
- **città:** Pedaso
- **indirizzo:** Via dei Piceni, 38, 63827 Pedaso FM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vista-d-amare-pedaso
- **sito:** https://vistadamarepedaso.wixsite.com/website
- **Google Maps:** https://maps.google.com/?cid=1234486372307723562&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vista-d-amare-pedaso.it.html

### 27. AGRITURISMO ZERTIN
- **id:** `0fed5756-e5b1-4ff4-9fe0-19500fbc8488`
- **source:** onboarding
- **slug:** `agriturismo-zertin-casnate-con-bernate`
- **città:** Peglio
- **indirizzo:** Via Ai Monti, 22010 Peglio CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zertin-casnate-con-bernate
- **sito:** http://www.agriturismozertin.com/
- **Google Maps:** https://maps.google.com/?cid=1199097252893537945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zertin-casnate-con-bernate.it.html

### 28. Albergo Balcone Sul Metauro
- **id:** `0bc72f37-9ef1-4c47-9dc9-bffb0e16a162`
- **source:** onboarding
- **slug:** `albergo-balcone-sul-metauro-peglio`
- **città:** Peglio
- **indirizzo:** Via Alessandro Manzoni, 20, 61049 Peglio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-balcone-sul-metauro-peglio
- **sito:** http://www.balconesulmetauro.it/
- **Google Maps:** https://maps.google.com/?cid=12503373037907706264&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-balcone-sul-metauro-peglio.it.html

### 29. Bed and Breakfast Casa Pascolone
- **id:** `0034edba-8f65-4ac7-b302-93a4925ddf47`
- **source:** onboarding
- **slug:** `bed-and-breakfast-casa-pascolone-pegognaga`
- **città:** Pegognaga
- **indirizzo:** Str. aldegatta, 11, 46020 Pegognaga MN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-casa-pascolone-pegognaga
- **sito:** http://www.casapascolone.it/
- **Google Maps:** https://maps.google.com/?cid=2996812415819170895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-casa-pascolone-pegognaga.it.html

### 30. CASA FANTINI / lake time
- **id:** `0b53bf89-aaf2-4ae9-b6d6-9f5630cb8802`
- **source:** onboarding
- **slug:** `casa-fantini-lake-time-arola`
- **città:** Pella
- **indirizzo:** Via Roma, 2, 28010 Pella NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-fantini-lake-time-arola
- **sito:** http://www.casafantinilaketime.com/
- **Google Maps:** https://maps.google.com/?cid=12180739256954078539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-fantini-lake-time-arola.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

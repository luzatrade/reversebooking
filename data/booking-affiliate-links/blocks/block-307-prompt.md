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

## Batch 307 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. REVERSE HOTEL 4 Stelle
- **id:** `546f92e0-b328-4cc4-9e33-36f1658c62ca`
- **source:** onboarding
- **slug:** `reverse-hotel-4-stelle-carovigno`
- **città:** Carovigno
- **indirizzo:** C/da Taverna Nuova - Loc. Pantanagianni, 72012 Carovigno BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/reverse-hotel-4-stelle-carovigno
- **sito:** http://www.reversehotel.it/
- **Google Maps:** https://maps.google.com/?cid=2004159191355225465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/reverse-hotel-4-stelle-carovigno.it.html

### 2. La Dimora del Sergente
- **id:** `47e36c2a-6123-4982-bb56-f8b59656a766`
- **source:** onboarding
- **slug:** `la-dimora-del-sergente-carovilli`
- **città:** Carovilli
- **indirizzo:** Largo del Carmelo, 9, Via V. Veneto, 14, 86083 Carovilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-sergente-carovilli
- **sito:** https://beb.it/dimoradelsergente
- **Google Maps:** https://maps.google.com/?cid=17472076222945691750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-sergente-carovilli.it.html

### 3. Masseria Monte Pizzi
- **id:** `8f754690-ca5f-45d8-a3bc-e50f61102cfd`
- **source:** onboarding
- **slug:** `masseria-monte-pizzi-carovilli`
- **città:** Carovilli
- **indirizzo:** Via Vaglie, 40, 40, 86083 Carovilli IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masseria-monte-pizzi-carovilli
- **sito:** http://www.masseriamontepizzi.it/
- **Google Maps:** https://maps.google.com/?cid=15788885679515184739&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masseria-monte-pizzi-carovilli.it.html

### 4. Snowake House
- **id:** `da999f40-c452-46aa-83cf-9ae5253a3d38`
- **source:** onboarding
- **slug:** `snowake-house-carovilli`
- **città:** Carovilli
- **indirizzo:** Via Sangro, 23, 67031 Castel di Sangro AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/snowake-house-carovilli
- **sito:** http://www.snowake.it/
- **Google Maps:** https://maps.google.com/?cid=2433542967958763691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/snowake-house-carovilli.it.html

### 5. Agriturismo Campogrande
- **id:** `48f7ad5e-e1e9-466b-9838-4a0a8f83a361`
- **source:** onboarding
- **slug:** `agriturismo-campogrande-carpaneto-piacentino`
- **città:** Carpaneto Piacentino
- **indirizzo:** Via Valera, 13, 29013 Carpaneto Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-campogrande-carpaneto-piacentino
- **sito:** http://www.campo-grande.net/
- **Google Maps:** https://maps.google.com/?cid=3772357787310935050&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-campogrande-carpaneto-piacentino.it.html

### 6. Hotel "La Maison de Vi"- country house et de charme
- **id:** `58c4a277-87ec-4bc8-aad7-61ade7f35e78`
- **source:** onboarding
- **slug:** `hotel-la-maison-de-vi-country-house-et-de-charme-carpaneto-piacentino`
- **città:** Carpaneto Piacentino
- **indirizzo:** Frazione Cimafava, 67, 29013 Carpaneto Piacentino PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-maison-de-vi-country-house-et-de-charme-carpaneto-piacentino
- **sito:** http://www.lamaisondevi.it/
- **Google Maps:** https://maps.google.com/?cid=1579201378674813862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-maison-de-vi-country-house-et-de-charme-carpaneto-piacentino.it.html

### 7. B&B Il Bughetto
- **id:** `9006c2bc-48e5-42d9-8d56-0f50fa7bc277`
- **source:** onboarding
- **slug:** `b-b-il-bughetto-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Poggiale, 16, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-bughetto-carpegna
- **sito:** https://www.ilbughetto.it/
- **Google Maps:** https://maps.google.com/?cid=1160137091879900511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-bughetto-carpegna.it.html

### 8. Bed and Breakfast Dal Tenente - Caffè del Corso
- **id:** `aa4e873e-30f3-4c9d-a28b-dba4e5058227`
- **source:** onboarding
- **slug:** `bed-and-breakfast-dal-tenente-caffe-del-corso-carpegna`
- **città:** Carpegna
- **indirizzo:** Corso Giuseppe Garibaldi, 22, 61048 Sant'Angelo in Vado PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-dal-tenente-caffe-del-corso-carpegna
- **sito:** https://www.bbdaltenente.it/
- **Google Maps:** https://maps.google.com/?cid=5263005048756924388&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-dal-tenente-caffe-del-corso-carpegna.it.html

### 9. Carpegna Town Suites
- **id:** `d0a3b89e-e9a1-4c8e-bc8d-91aea1127d64`
- **source:** onboarding
- **slug:** `carpegna-town-suites-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Giacomo Leopardi, 2, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carpegna-town-suites-carpegna
- **sito:** https://www.carpegnatownsuites.it/
- **Google Maps:** https://maps.google.com/?cid=3286081085314541665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carpegna-town-suites-carpegna.it.html

### 10. Hotel Anna
- **id:** `bf14e6ad-93f4-4067-be99-023251bb731a`
- **source:** onboarding
- **slug:** `hotel-anna-carpegna`
- **città:** Carpegna
- **indirizzo:** Vicolo Francioni, 4, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-anna-carpegna
- **sito:** http://www.hotelannacarpegna.it/
- **Google Maps:** https://maps.google.com/?cid=12927745642068856243&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-anna-carpegna.it.html

### 11. Hotel Ulisse
- **id:** `5944b6da-1f81-42ae-b7c5-9709f6deeb17`
- **source:** onboarding
- **slug:** `hotel-ulisse-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Nicola Amaducci, 16, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ulisse-carpegna
- **sito:** http://www.hotelulisse.it/
- **Google Maps:** https://maps.google.com/?cid=7619721981319822065&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ulisse-carpegna.it.html

### 12. Il Poggio
- **id:** `4e290369-e293-42d7-92a2-c6594bf7432c`
- **source:** onboarding
- **slug:** `il-poggio-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Poggio, 22, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-poggio-carpegna
- **sito:** http://www.hotelilpoggio.it/
- **Google Maps:** https://maps.google.com/?cid=18095998031137130069&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-poggio-carpegna.it.html

### 13. La Cegna
- **id:** `fed2038e-8f93-4eab-83fc-170ab2a9e2a4`
- **source:** onboarding
- **slug:** `la-cegna-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Ca' Fantino, 61010 Montemaggio PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-cegna-carpegna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6461776226450508028&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-cegna-carpegna.it.html

### 14. Ristorante locanda Il Mandriano
- **id:** `0a751264-b172-44b7-9e30-9aa011da037e`
- **source:** onboarding
- **slug:** `ristorante-locanda-il-mandriano-carpegna`
- **città:** Carpegna
- **indirizzo:** Via Cantoniera, 70, 61021 Carpegna PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-locanda-il-mandriano-carpegna
- **sito:** http://ilmandriano.it/
- **Google Maps:** https://maps.google.com/?cid=9774191189296058181&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-locanda-il-mandriano-carpegna.it.html

### 15. Civico 43
- **id:** `6f08f946-01d9-427c-a5d6-0993b9d0abc4`
- **source:** onboarding
- **slug:** `civico-43-carpenedolo`
- **città:** Carpenedolo
- **indirizzo:** Via Madonna del Castello, 43, 25013 Carpenedolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-43-carpenedolo
- **sito:** https://www.bbcivico43.it/
- **Google Maps:** https://maps.google.com/?cid=15070866204819725844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-43-carpenedolo.it.html

### 16. B&B Cascina Olmo
- **id:** `6c09c163-228f-426e-b04c-845f36effd63`
- **source:** onboarding
- **slug:** `b-b-cascina-olmo-carpeneto`
- **città:** Carpeneto
- **indirizzo:** Via della Costa, 32, 15071 Carpeneto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-olmo-carpeneto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2226689201739554532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-olmo-carpeneto.it.html

### 17. B&B Cascina Rosa Camilla
- **id:** `a1321626-36ec-4fcc-8171-b705c3c5beb2`
- **source:** onboarding
- **slug:** `b-b-cascina-rosa-camilla-carpeneto`
- **città:** Carpeneto
- **indirizzo:** Str. Vicinale Orsecco, 450, 15071 Carpeneto AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-rosa-camilla-carpeneto
- **sito:** https://www.cascinarosacamilla.it/
- **Google Maps:** https://maps.google.com/?cid=1280760340975550810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-rosa-camilla-carpeneto.it.html

### 18. Affittacamere Ventisettembre
- **id:** `50264e7c-9f5a-4f1c-8cce-e262400dc807`
- **source:** onboarding
- **slug:** `affittacamere-ventisettembre-carpi`
- **città:** Carpi
- **indirizzo:** Via XX Settembre, 23, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-ventisettembre-carpi
- **sito:** https://www.facebook.com/ventisettembrecarpi/
- **Google Maps:** https://maps.google.com/?cid=3456484211428664910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-ventisettembre-carpi.it.html

### 19. Agriturismo Ca' Marsiglia
- **id:** `9308504b-d8d6-4420-90ee-bdf61d6615b6`
- **source:** onboarding
- **slug:** `agriturismo-ca-marsiglia-carpi`
- **città:** Carpi
- **indirizzo:** Via Provinciale Motta, 468 109, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-marsiglia-carpi
- **sito:** https://agriturismo-ca-marsiglia.camerainitalia.top/
- **Google Maps:** https://maps.google.com/?cid=6668261623263686812&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-marsiglia-carpi.it.html

### 20. Agriturismo La Stumina
- **id:** `e35f780b-decb-46d2-9c9a-e47e78c3f3cf`
- **source:** onboarding
- **slug:** `agriturismo-la-stumina-carpi`
- **città:** Carpi
- **indirizzo:** Via Ascari 6 A Cortile di, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-stumina-carpi
- **sito:** https://lastumina.it/
- **Google Maps:** https://maps.google.com/?cid=15604901698190277217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-stumina-carpi.it.html

### 21. al civico 73 Bed & Breakfast
- **id:** `65dc8156-c4eb-4d23-927c-0e9baee189ee`
- **source:** onboarding
- **slug:** `al-civico-73-bed-breakfast-carpi`
- **città:** Carpi
- **indirizzo:** strada statale 413 romana sud, 73, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-civico-73-bed-breakfast-carpi
- **sito:** https://www.facebook.com/share/FWY18g73oH7NadDc/
- **Google Maps:** https://maps.google.com/?cid=1410787343538999031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-civico-73-bed-breakfast-carpi.it.html

### 22. B&B La Francesa
- **id:** `09c2a4d6-4a83-443e-8426-37a93ca46175`
- **source:** onboarding
- **slug:** `b-b-la-francesa-carpi`
- **città:** Carpi
- **indirizzo:** Stradello Fassi, 3, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-francesa-carpi
- **sito:** http://www.lafrancesa.it/
- **Google Maps:** https://maps.google.com/?cid=4974422522290438851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-francesa-carpi.it.html

### 23. B&B Primavera
- **id:** `358ef493-133b-45bb-8730-c3c108b991a9`
- **source:** onboarding
- **slug:** `b-b-primavera-campagnola-emilia`
- **città:** Carpi
- **indirizzo:** Via Chiesa di Santa Croce, 9, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-primavera-campagnola-emilia
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=787856830265312195&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-primavera-campagnola-emilia.it.html

### 24. B&B Villa dei Cigni Reali
- **id:** `a8cf7e57-0cdd-42b0-9f76-0a6e9638a87b`
- **source:** onboarding
- **slug:** `b-b-villa-dei-cigni-reali-carpi`
- **città:** Carpi
- **indirizzo:** Via Marchiona, 10a, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-dei-cigni-reali-carpi
- **sito:** https://beb.it/villadeicignireali
- **Google Maps:** https://maps.google.com/?cid=12891399753830060887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-dei-cigni-reali-carpi.it.html

### 25. Bed & Breakfast Villa delle Palme
- **id:** `272e2255-5e21-464f-b3ad-18a7afe17751`
- **source:** onboarding
- **slug:** `bed-breakfast-villa-delle-palme-carpi`
- **città:** Carpi
- **indirizzo:** Via Pola Esterna, 13, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-villa-delle-palme-carpi
- **sito:** https://recommendedbyjiri.eu/b-amp-b-villa-delle-palme-italy
- **Google Maps:** https://maps.google.com/?cid=1378608333497918914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-villa-delle-palme-carpi.it.html

### 26. Borgo CASE NUOVE Bed and Breakfast
- **id:** `5a3b3d3f-1114-45e3-9643-6fab03039d12`
- **source:** onboarding
- **slug:** `borgo-case-nuove-bed-and-breakfast-carpi`
- **città:** Carpi
- **indirizzo:** Stradello Donella, 10A, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-case-nuove-bed-and-breakfast-carpi
- **sito:** https://www.facebook.com/borgocasenuove/
- **Google Maps:** https://maps.google.com/?cid=8846128330074513945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-case-nuove-bed-and-breakfast-carpi.it.html

### 27. Carpi Suite – Appartamenti Minghetti
- **id:** `ece273c2-4395-4732-a3f5-f6cce2dd9f78`
- **source:** onboarding
- **slug:** `carpi-suite-appartamenti-minghetti-carpi`
- **città:** Carpi
- **indirizzo:** Via Marco Minghetti, 23, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carpi-suite-appartamenti-minghetti-carpi
- **sito:** https://carpisuite.it/
- **Google Maps:** https://maps.google.com/?cid=13218798667711605482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carpi-suite-appartamenti-minghetti-carpi.it.html

### 28. Carpi Suite – Appartamento B&B a Carpi
- **id:** `eed2a7df-4d04-4fa2-a68f-7b7fd3a1907d`
- **source:** onboarding
- **slug:** `carpi-suite-appartamento-b-b-a-carpi-carpi`
- **città:** Carpi
- **indirizzo:** Via Federico Garcia Lorca, 1, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/carpi-suite-appartamento-b-b-a-carpi-carpi
- **sito:** https://www.carpisuite.it/
- **Google Maps:** https://maps.google.com/?cid=16066096310190007507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/carpi-suite-appartamento-b-b-a-carpi-carpi.it.html

### 29. Da Maxim affittacamere
- **id:** `78d29de9-ef3a-4a8f-babd-1af33085a8a7`
- **source:** onboarding
- **slug:** `da-maxim-affittacamere-carpi`
- **città:** Carpi
- **indirizzo:** Via Della Rosa Parte Est, 35, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/da-maxim-affittacamere-carpi
- **sito:** https://staycentral.eu/da-maxim-carpi/
- **Google Maps:** https://maps.google.com/?cid=11006685895771858500&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/da-maxim-affittacamere-carpi.it.html

### 30. Hotel Carpi
- **id:** `3cd1f259-ae5c-4794-a833-3870c5c8380e`
- **source:** onboarding
- **slug:** `hotel-carpi-carpi`
- **città:** Carpi
- **indirizzo:** Via delle Magliaie, 2/4, 41012 Carpi MO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-carpi-carpi
- **sito:** http://www.hotelcarpi.it/
- **Google Maps:** https://maps.google.com/?cid=7086784238155924871&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-carpi-carpi.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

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

## Batch 648 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel del Parco
- **id:** `6b70ee39-21d5-4e97-a87d-21144aee2653`
- **source:** onboarding
- **slug:** `hotel-del-parco-besate`
- **città:** Vigevano
- **indirizzo:** Corso Milano, 95, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-del-parco-besate
- **sito:** http://www.delparcohotel.it/
- **Google Maps:** https://maps.google.com/?cid=12521891368623840918&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-del-parco-besate.it.html

### 2. Hotel Ducale
- **id:** `21c4a4e5-5ddc-4b46-b16d-17b37d63d454`
- **source:** onboarding
- **slug:** `hotel-ducale-vigevano`
- **città:** Vigevano
- **indirizzo:** Via G. G. Trivulzio, 8, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ducale-vigevano
- **sito:** http://hotel-ducale.org.es/
- **Google Maps:** https://maps.google.com/?cid=7952015876619713689&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ducale-vigevano.it.html

### 3. Il Cottage
- **id:** `42dec0ea-3097-4b96-a2c7-af9d83e812b2`
- **source:** onboarding
- **slug:** `il-cottage-vigevano`
- **città:** Vigevano
- **indirizzo:** Corso Torino, 118/25, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cottage-vigevano
- **sito:** http://bnbvigevano.com/
- **Google Maps:** https://maps.google.com/?cid=15831262068015634839&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cottage-vigevano.it.html

### 4. Nuovo Hotel
- **id:** `f412d926-206f-4fd4-88b6-1cac8fbcb318`
- **source:** onboarding
- **slug:** `nuovo-hotel-vigevano`
- **città:** Vigevano
- **indirizzo:** Corso P. Togliatti, 21, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nuovo-hotel-vigevano
- **sito:** http://www.nuovohotelvigevano.com/
- **Google Maps:** https://maps.google.com/?cid=3798266321957997046&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nuovo-hotel-vigevano.it.html

### 5. Piccola Torre Maison
- **id:** `88202e99-64ca-444e-96eb-6d90fa3ba202`
- **source:** onboarding
- **slug:** `piccola-torre-maison-vigevano`
- **città:** Vigevano
- **indirizzo:** Via Giovanni Merula, 39, 27029 Vigevano PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/piccola-torre-maison-vigevano
- **sito:** http://www.piccolatorre.it/
- **Google Maps:** https://maps.google.com/?cid=12342693315212634470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/piccola-torre-maison-vigevano.it.html

### 6. Terrazze sul Frido
- **id:** `6a04eb22-dfa1-4a73-9b44-d3b6ece98777`
- **source:** onboarding
- **slug:** `terrazze-sul-frido-viggianello`
- **città:** Viggianello
- **indirizzo:** C/da conocchielle 11, 85040 Viggianello PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/terrazze-sul-frido-viggianello
- **sito:** https://frido.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=13716381085956873815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/terrazze-sul-frido-viggianello.it.html

### 7. B&B Il Belvedere
- **id:** `d3c3fa57-cc6b-431c-9c5b-2e6a2426537c`
- **source:** onboarding
- **slug:** `b-b-il-belvedere-viggiano`
- **città:** Viggiano
- **indirizzo:** Vico Storto S. Oronzio, 22, 85059 Viggiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-belvedere-viggiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=567027923269291159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-belvedere-viggiano.it.html

### 8. Hotel Theotokos
- **id:** `d5e776aa-9311-497e-a9c7-6393d32b06a5`
- **source:** onboarding
- **slug:** `hotel-theotokos-viggiano`
- **città:** Viggiano
- **indirizzo:** Via Don Francesco Romagnano, 2, 85059 Viggiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-theotokos-viggiano
- **sito:** http://hoteltheotokos.it/
- **Google Maps:** https://maps.google.com/?cid=11275609177710334343&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-theotokos-viggiano.it.html

### 9. Il Castello
- **id:** `bde41274-f77e-48c7-a226-38ef5d297688`
- **source:** onboarding
- **slug:** `il-castello-viggiano`
- **città:** Viggiano
- **indirizzo:** III, Vico I Castello, 10, 85059 Viggiano PZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-castello-viggiano
- **sito:** https://castello.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=3776467891983328758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-castello-viggiano.it.html

### 10. Agriturismo La Fucina
- **id:** `c7b41b02-7612-4693-b82a-964bceb81d73`
- **source:** onboarding
- **slug:** `agriturismo-la-fucina-vigliano-biellese`
- **città:** Vigliano Biellese
- **indirizzo:** Via alla Fucina, 1, 13856 Vigliano Biellese BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-fucina-vigliano-biellese
- **sito:** http://agriturismolafucina.it/
- **Google Maps:** https://maps.google.com/?cid=4178972756064661731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-fucina-vigliano-biellese.it.html

### 11. B&B Ca' Poggio
- **id:** `dce5cb46-24c9-4305-9794-a91f6314ad7a`
- **source:** onboarding
- **slug:** `b-b-ca-poggio-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Via Ca' Poggio, 17, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-poggio-vignale-monferrato
- **sito:** http://www.feldenkraismovimento.it/
- **Google Maps:** https://maps.google.com/?cid=6297865703604426536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-poggio-vignale-monferrato.it.html

### 12. B&B Locanda Il Cortile
- **id:** `cf37f6fd-b7fa-4384-be6b-d034c73a6bf5`
- **source:** onboarding
- **slug:** `b-b-locanda-il-cortile-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Via Evasio Rossi, 14, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-il-cortile-vignale-monferrato
- **sito:** http://www.trattoriasarroc.net/
- **Google Maps:** https://maps.google.com/?cid=12728067869872713367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-il-cortile-vignale-monferrato.it.html

### 13. Bed and Breakfast - Agriturismo Cascina Alberta
- **id:** `aa63114d-6631-404c-b42e-3cf340fd74f5`
- **source:** onboarding
- **slug:** `bed-and-breakfast-agriturismo-cascina-alberta-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Via Ca' Prano, 14, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-agriturismo-cascina-alberta-vignale-monferrato
- **sito:** https://cascinalberta.it/
- **Google Maps:** https://maps.google.com/?cid=3897485642737664814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-agriturismo-cascina-alberta-vignale-monferrato.it.html

### 14. BELCASALE - Camere in collina
- **id:** `9cfea908-9681-47dd-bc33-f8fa49b03d37`
- **source:** hotel
- **slug:** `belcasale-camere-in-collina-vignale-monferrato-2`
- **città:** Vignale Monferrato
- **indirizzo:** Ca’ Molignano, 7, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belcasale-camere-in-collina-vignale-monferrato-2
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7004549227553425245&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belcasale-camere-in-collina-vignale-monferrato-2.it.html

### 15. BELVEDERE MONFERRATO Relais&Wellness
- **id:** `a166d604-9c17-4fa5-b76e-ebc6f744d535`
- **source:** onboarding
- **slug:** `belvedere-monferrato-relais-wellness-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Ca' Molignano, 1, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/belvedere-monferrato-relais-wellness-vignale-monferrato
- **sito:** https://www.belvederemonferrato.it/
- **Google Maps:** https://maps.google.com/?cid=7518732834754031708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/belvedere-monferrato-relais-wellness-vignale-monferrato.it.html

### 16. Casa
- **id:** `25e1ed90-f89e-4ed1-8507-d98589761af4`
- **source:** onboarding
- **slug:** `casa-casorzo-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Cascina Milano n.7, frazione Mongetto, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-casorzo-monferrato
- **sito:** https://www.cantina-hicetnunc.it/
- **Google Maps:** https://maps.google.com/?cid=3192180770266195095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-casorzo-monferrato.it.html

### 17. Le Libellule Relais
- **id:** `d3b410af-dc20-4f62-80c1-b3d4e02cc13e`
- **source:** onboarding
- **slug:** `le-libellule-relais-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Via Ca' Dietro Pavese, 5, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-libellule-relais-vignale-monferrato
- **sito:** https://www.lelibellulerelais.com/
- **Google Maps:** https://maps.google.com/?cid=17941590083466002859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-libellule-relais-vignale-monferrato.it.html

### 18. Villa Morneto - Relais & Agriturismo
- **id:** `d57e8085-51b3-4a1e-a2ee-c5ee0eb21441`
- **source:** onboarding
- **slug:** `villa-morneto-relais-agriturismo-vignale-monferrato`
- **città:** Vignale Monferrato
- **indirizzo:** Via Ca' Morneto, 3, 15049 Vignale Monferrato AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-morneto-relais-agriturismo-vignale-monferrato
- **sito:** https://www.villamorneto.it/
- **Google Maps:** https://maps.google.com/?cid=7691076352325953572&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-morneto-relais-agriturismo-vignale-monferrato.it.html

### 19. Albergo Ristorante Il Griso
- **id:** `16c10b70-3a64-491a-8a10-16fc0b88d95b`
- **source:** onboarding
- **slug:** `albergo-ristorante-il-griso-vignate`
- **città:** Vignate
- **indirizzo:** Via Nuova Cassanese, 94, 20052 Vignate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-il-griso-vignate
- **sito:** https://www.albergoristoranteilgriso.it/
- **Google Maps:** https://maps.google.com/?cid=13161689881069320584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-il-griso-vignate.it.html

### 20. B&B Cascina Delle Signore
- **id:** `a4e1f00a-11e8-4b3a-9a51-c8a009493f99`
- **source:** onboarding
- **slug:** `b-b-cascina-delle-signore-vignole-borbera`
- **città:** Vignole Borbera
- **indirizzo:** Via Dante Alighieri, 13, 15060 Vignole Borbera AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-delle-signore-vignole-borbera
- **sito:** https://www.instagram.com/cascina_delle_signore/
- **Google Maps:** https://maps.google.com/?cid=10233543947753811949&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-delle-signore-vignole-borbera.it.html

### 21. La Brenta Vecchia Ristorante & Alloggi
- **id:** `d41b9553-84c1-466f-bb46-774e110443a6`
- **source:** onboarding
- **slug:** `la-brenta-vecchia-ristorante-alloggi-vigodarzere`
- **città:** Vigodarzere
- **indirizzo:** Via Maresana, 22 /A, 35010 Vigodarzere PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-brenta-vecchia-ristorante-alloggi-vigodarzere
- **sito:** https://www.labrentavecchia.it/
- **Google Maps:** https://maps.google.com/?cid=3946796341590557182&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-brenta-vecchia-ristorante-alloggi-vigodarzere.it.html

### 22. B&B La Bouganville
- **id:** `fde6b536-bbdb-489a-8299-c992f87fcfa3`
- **source:** onboarding
- **slug:** `b-b-la-bouganville-vigolo`
- **città:** Vigolo
- **indirizzo:** Via degli Alpini, 31, 24060 Vigolo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-bouganville-vigolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=18233568497905809662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-bouganville-vigolo.it.html

### 23. Hotel Residence VigOne
- **id:** `cbe9af80-818c-43d2-a2e4-5988bbc82668`
- **source:** onboarding
- **slug:** `hotel-residence-vigone-vigone`
- **città:** Vigone
- **indirizzo:** Via Montagna, 3, 10067 Vigone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-residence-vigone-vigone
- **sito:** http://www.vigone.com/
- **Google Maps:** https://maps.google.com/?cid=2840101665755277732&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-residence-vigone-vigone.it.html

### 24. Tenuta Ajrale Country house e Location Eventi
- **id:** `d2dc07e5-efbd-417c-bb0e-5d53cede1843`
- **source:** onboarding
- **slug:** `tenuta-ajrale-country-house-e-location-eventi-vigone`
- **città:** Vigone
- **indirizzo:** Via Pinerolo, 100, 10067 Vigone TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-ajrale-country-house-e-location-eventi-vigone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2420248467603465791&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-ajrale-country-house-e-location-eventi-vigone.it.html

### 25. Agriturismo Villa Serena
- **id:** `49098c34-9860-4b8e-b6cc-641d8f1d80af`
- **source:** onboarding
- **slug:** `agriturismo-villa-serena-arzergrande`
- **città:** Vigonovo
- **indirizzo:** Via Nogia, 28, 30030 Vigonovo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-serena-arzergrande
- **sito:** http://www.agriturismovillaserena.it/
- **Google Maps:** https://maps.google.com/?cid=6736291489167275372&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-serena-arzergrande.it.html

### 26. Il Farfasole
- **id:** `37041db2-a72b-4863-b076-aa63693de69b`
- **source:** onboarding
- **slug:** `il-farfasole-arzergrande`
- **città:** Vigonovo
- **indirizzo:** Via Giovanni Pascoli, 113, 30030 Vigonovo VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-farfasole-arzergrande
- **sito:** http://www.ilfarfasole.it/
- **Google Maps:** https://maps.google.com/?cid=1228257762919257760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-farfasole-arzergrande.it.html

### 27. Agrialloggio Verde Fiore di Gambaro Roberto
- **id:** `2ec31511-db4e-42f7-9217-61878b5b8bc0`
- **source:** onboarding
- **slug:** `agrialloggio-verde-fiore-di-gambaro-roberto-vigonza`
- **città:** Vigonza
- **indirizzo:** Via A. Volta, 65A, 35010 Vigonza PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrialloggio-verde-fiore-di-gambaro-roberto-vigonza
- **sito:** https://www.agrialloggioverdefiore.it/
- **Google Maps:** https://maps.google.com/?cid=4827893047834258365&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrialloggio-verde-fiore-di-gambaro-roberto-vigonza.it.html

### 28. Agriturismo Villa Selvatico
- **id:** `533d059f-ef7e-4f69-9c46-b7d195837c15`
- **source:** onboarding
- **slug:** `agriturismo-villa-selvatico-vigonza`
- **città:** Vigonza
- **indirizzo:** Via Pietro Selvatico, 1, 35010 Vigonza PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-villa-selvatico-vigonza
- **sito:** http://www.villa-selvatico.com/
- **Google Maps:** https://maps.google.com/?cid=3996179876674304302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-villa-selvatico-vigonza.it.html

### 29. Matrix Hotel & Residence
- **id:** `ab9c7893-6b67-4208-9fb0-482032834a11`
- **source:** onboarding
- **slug:** `matrix-hotel-residence-vigonza`
- **città:** Vigonza
- **indirizzo:** Via Germania, 22, 35010 Vigonza PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/matrix-hotel-residence-vigonza
- **sito:** https://matrixhotel.it/
- **Google Maps:** https://maps.google.com/?cid=886394798856372883&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/matrix-hotel-residence-vigonza.it.html

### 30. VillaLuigia
- **id:** `92790601-93ff-4344-8b46-7896a4105915`
- **source:** onboarding
- **slug:** `villaluigia-vigonza`
- **città:** Vigonza
- **indirizzo:** Via Umberto I, 10, 35010 Vigonza PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villaluigia-vigonza
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9974269792853526410&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villaluigia-vigonza.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

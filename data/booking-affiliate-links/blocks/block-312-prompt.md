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

## Batch 312 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&b e Ristorante Le Rose
- **id:** `79820fc4-b18b-4ec4-abd3-b6cb2386a051`
- **source:** onboarding
- **slug:** `b-b-e-ristorante-le-rose-carzano`
- **città:** Carzano
- **indirizzo:** Via XVIII Settembre, 35, 38050 Carzano TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-e-ristorante-le-rose-carzano
- **sito:** http://www.le-rose.it/
- **Google Maps:** https://maps.google.com/?cid=13228082591729041006&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-e-ristorante-le-rose-carzano.it.html

### 2. Masetto Egidio Eco-Agritur
- **id:** `9c763762-3ea5-4080-b2e7-24995ff05d3b`
- **source:** onboarding
- **slug:** `masetto-egidio-eco-agritur-carzano`
- **città:** Carzano
- **indirizzo:** Via della, Via della Róda 1, 6, 38059 Strigno TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/masetto-egidio-eco-agritur-carzano
- **sito:** http://www.masettoegidio.it/
- **Google Maps:** https://maps.google.com/?cid=1907365481232217592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/masetto-egidio-eco-agritur-carzano.it.html

### 3. Agriturismo La Quercia
- **id:** `b6df1f1b-67c0-4c88-959f-c30cb23793e4`
- **source:** onboarding
- **slug:** `agriturismo-la-quercia-casacalenda`
- **città:** Casacalenda
- **indirizzo:** Contrada Convento, 2, 86043 Casacalenda CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quercia-casacalenda
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=575484216394130821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quercia-casacalenda.it.html

### 4. B&B Arcobaleno
- **id:** `2be2c32d-ab04-42d0-af43-be8bb6dfdd79`
- **source:** onboarding
- **slug:** `b-b-arcobaleno-casacalenda`
- **città:** Casacalenda
- **indirizzo:** Viale Kennedy, 34, 86043 Casacalenda CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arcobaleno-casacalenda
- **sito:** https://bb-arcobaleno.tipsitaly.top/
- **Google Maps:** https://maps.google.com/?cid=8387723957103256220&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arcobaleno-casacalenda.it.html

### 5. Affittacamere Montepiano - Day USE
- **id:** `775f93ff-9c10-4712-9357-3d13a6534ed2`
- **source:** onboarding
- **slug:** `affittacamere-montepiano-day-use-casacanditella`
- **città:** Casacanditella
- **indirizzo:** Via Montepiano, 36, 66010 San Rocco CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-montepiano-day-use-casacanditella
- **sito:** https://www.affittacameremontepiano.com/
- **Google Maps:** https://maps.google.com/?cid=12006562716627125864&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-montepiano-day-use-casacanditella.it.html

### 6. Affittacamere Silvagni
- **id:** `0a5a69d4-2aa0-420c-b71a-8e9761b88400`
- **source:** onboarding
- **slug:** `affittacamere-silvagni-casagiove`
- **città:** Casagiove
- **indirizzo:** Piazza Pasquale Silvagni, 11, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-silvagni-casagiove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6075305293709203826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-silvagni-casagiove.it.html

### 7. B&B Alle porte di Caserta
- **id:** `4da77ba7-2991-45d8-b468-a52c641e8802`
- **source:** onboarding
- **slug:** `b-b-alle-porte-di-caserta-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Caduti sul Lavoro, 14, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-alle-porte-di-caserta-casagiove
- **sito:** https://alle-porte.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=15411928676229198622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-alle-porte-di-caserta-casagiove.it.html

### 8. B&B Chapeau
- **id:** `f830f563-9235-4953-a6f8-3363aeaf23df`
- **source:** onboarding
- **slug:** `b-b-chapeau-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Torrino, 14, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-chapeau-casagiove
- **sito:** https://bbchapeau.it/
- **Google Maps:** https://maps.google.com/?cid=8753407801180468588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-chapeau-casagiove.it.html

### 9. B&B Le Corti
- **id:** `f5f8cf31-9147-4622-8732-902a2df13bbd`
- **source:** onboarding
- **slug:** `b-b-le-corti-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Mantova, 13, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-corti-casagiove
- **sito:** https://linktr.ee/beblecorti?utm_source=linktree_profile_share
- **Google Maps:** https://maps.google.com/?cid=5717391142092610097&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-corti-casagiove.it.html

### 10. bedbreakfast "Caserta Royale Apartment"
- **id:** `7f5b3c84-ff11-4370-b284-f0304e0e0b0b`
- **source:** onboarding
- **slug:** `bedbreakfast-caserta-royale-apartment-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Caduti sul Lavoro, 14, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bedbreakfast-caserta-royale-apartment-casagiove
- **sito:** http://casertaroyaleapartment.com/?utm_source=gmb&utm_medium=referral
- **Google Maps:** https://maps.google.com/?cid=4775834579818996978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bedbreakfast-caserta-royale-apartment-casagiove.it.html

### 11. Casa Casagiove
- **id:** `e8f15372-9260-4252-8ff0-2c5d12b4cb59`
- **source:** onboarding
- **slug:** `casa-casagiove-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Ferrante Fratelli, 13, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-casagiove-casagiove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15732769903468318590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-casagiove-casagiove.it.html

### 12. Caserta Royale Suites
- **id:** `29318707-f9fb-4406-b696-f1e2390614ce`
- **source:** onboarding
- **slug:** `caserta-royale-suites-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Regalone, 19, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/caserta-royale-suites-casagiove
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11817940643648631766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/caserta-royale-suites-casagiove.it.html

### 13. Hotel Regina
- **id:** `f2d8b47e-c97e-4209-a7cd-205cb0e8a329`
- **source:** onboarding
- **slug:** `hotel-regina-casagiove`
- **città:** Casagiove
- **indirizzo:** Via Nazionale Appia, 34, 81022 Casagiove CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-regina-casagiove
- **sito:** http://www.hotelreginacaserta.it/
- **Google Maps:** https://maps.google.com/?cid=7727820617532883968&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-regina-casagiove.it.html

### 14. Cascina Merlanetta - Agriturismo & Fattoria didattica
- **id:** `c2664229-32cb-4181-814f-ab80e94c6158`
- **source:** onboarding
- **slug:** `cascina-merlanetta-agriturismo-fattoria-didattic-casal-cermelli`
- **città:** Casal Cermelli
- **indirizzo:** Via Ovada, 42, 15072 Casal Cermelli AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-merlanetta-agriturismo-fattoria-didattic-casal-cermelli
- **sito:** http://www.cascinamerlanetta.it/
- **Google Maps:** https://maps.google.com/?cid=11313692983477152663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-merlanetta-agriturismo-fattoria-didattic-casal-cermelli.it.html

### 15. Hotel Miramare
- **id:** `53cce641-acf3-4824-9ee0-2a7c54767dda`
- **source:** onboarding
- **slug:** `hotel-miramare-casal-di-principe`
- **città:** Casal di Principe
- **indirizzo:** Via Domitiana, 75/C, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-miramare-casal-di-principe
- **sito:** http://www.hotelmiramaresas.com/
- **Google Maps:** https://maps.google.com/?cid=16026927584762240768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-miramare-casal-di-principe.it.html

### 16. Hotel Orizzonte
- **id:** `06db16e0-a029-4e7a-8ac6-7c94709ae395`
- **source:** onboarding
- **slug:** `hotel-orizzonte-casal-di-principe`
- **città:** Casal di Principe
- **indirizzo:** Via S. Francesco a Patria, 189, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-orizzonte-casal-di-principe
- **sito:** http://orizzontehotel.it/
- **Google Maps:** https://maps.google.com/?cid=6122474845226119834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-orizzonte-casal-di-principe.it.html

### 17. Hotel Tempio
- **id:** `f5cbc610-5551-4238-9116-9ce0c3ac0272`
- **source:** onboarding
- **slug:** `hotel-tempio-casal-di-principe`
- **città:** Casal di Principe
- **indirizzo:** Via Carrafiello, 8, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tempio-casal-di-principe
- **sito:** https://www.hoteltempio.it/
- **Google Maps:** https://maps.google.com/?cid=10104682535602098662&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tempio-casal-di-principe.it.html

### 18. Hotel Tiffany
- **id:** `62eea569-524b-4073-ac68-520c07b3985d`
- **source:** onboarding
- **slug:** `hotel-tiffany-casal-di-principe`
- **città:** Casal di Principe
- **indirizzo:** Via Ripuaria, 104, 80014 Giugliano in Campania NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tiffany-casal-di-principe
- **sito:** http://www.hoteltiffany.net/
- **Google Maps:** https://maps.google.com/?cid=15368232836484210599&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tiffany-casal-di-principe.it.html

### 19. La sosta in suite
- **id:** `6c790bae-fac0-4b01-9ace-1408b60434c8`
- **source:** onboarding
- **slug:** `la-sosta-in-suite-casal-di-principe`
- **città:** Casal di Principe
- **indirizzo:** Via D. G. Giovenale, 10, 81030 Villa di Briano CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-sosta-in-suite-casal-di-principe
- **sito:** http://www.lasostainsuite.it/
- **Google Maps:** https://maps.google.com/?cid=16614289697463834319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-sosta-in-suite-casal-di-principe.it.html

### 20. Affittacamere ( fitti brevi) Casa ALCA Casal Velino
- **id:** `a5d8eb16-9a09-4a2c-9b8c-aea929d14e77`
- **source:** onboarding
- **slug:** `affittacamere-fitti-brevi-casa-alca-casal-velino-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Pio XII, 84040 Acquavella SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-fitti-brevi-casa-alca-casal-velino-casal-velino
- **sito:** https://www.booking.com/hotel/it/affittacamere-alca.it.html
- **Google Maps:** https://maps.google.com/?cid=13293798829584961478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-fitti-brevi-casa-alca-casal-velino-casal-velino.it.html

### 21. Agriturismo il Pozzo
- **id:** `b8f8256a-f623-4024-8104-52e489ba9820`
- **source:** onboarding
- **slug:** `agriturismo-il-pozzo-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Ardisani, 29, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-pozzo-casal-velino
- **sito:** https://www.agriturismoilpozzo.it/
- **Google Maps:** https://maps.google.com/?cid=1636832875916920608&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-pozzo-casal-velino.it.html

### 22. Agriturismo San Giorgio
- **id:** `0d5c3ea0-de9a-4275-8557-4b235f5d1230`
- **source:** onboarding
- **slug:** `agriturismo-san-giorgio-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via San Giorgio, 14, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-san-giorgio-casal-velino
- **sito:** https://www.sangiorgioagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=12522721381669063328&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-san-giorgio-casal-velino.it.html

### 23. Agriturismo Zio Cristoforo, ristorante e piscina
- **id:** `adf01aea-7d49-46c5-8cbf-ccfe000f69f0`
- **source:** onboarding
- **slug:** `agriturismo-zio-cristoforo-ristorante-e-piscina-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Chiuse, 40, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-zio-cristoforo-ristorante-e-piscina-casal-velino
- **sito:** http://www.agriturismoziocristoforo.com/
- **Google Maps:** https://maps.google.com/?cid=9308108559735719912&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-zio-cristoforo-ristorante-e-piscina-casal-velino.it.html

### 24. Hotel Indaco
- **id:** `5d1d21fd-e2b2-4122-8701-5b20a4ccfbf5`
- **source:** onboarding
- **slug:** `hotel-indaco-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Virgilio, 5, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-indaco-casal-velino
- **sito:** https://www.booking.com/Share-7r7y8K
- **Google Maps:** https://maps.google.com/?cid=6932190809487434822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-indaco-casal-velino.it.html

### 25. Hotel La Vela
- **id:** `969bd833-97cb-4331-8476-7d8ce81d0821`
- **source:** onboarding
- **slug:** `hotel-la-vela-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Caracciolo, 96, 84068 Pioppi SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-vela-casal-velino
- **sito:** https://www.lavelapioppi.com/?utm_source=GMB&utm_medium=schedalocal&utm_campaign=local
- **Google Maps:** https://maps.google.com/?cid=15362913023252202008&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-vela-casal-velino.it.html

### 26. Hotel Leucosya
- **id:** `c23c88f0-4938-4ebe-bc15-5141f3cd1221`
- **source:** onboarding
- **slug:** `hotel-leucosya-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Donna Sabella, 1, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-leucosya-casal-velino
- **sito:** http://www.leucosyahotel.com/
- **Google Maps:** https://maps.google.com/?cid=4509329657222551415&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-leucosya-casal-velino.it.html

### 27. Hotel Stella Maris 4 stelle Cilento
- **id:** `60dd17d9-9fc0-4a36-9de8-a8119e9221b8`
- **source:** onboarding
- **slug:** `hotel-stella-maris-4-stelle-cilento-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Velia, 156, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-maris-4-stelle-cilento-casal-velino
- **sito:** http://www.hotelclubstellamaris.it/
- **Google Maps:** https://maps.google.com/?cid=7855453543438116556&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-maris-4-stelle-cilento-casal-velino.it.html

### 28. Hydra Club Hotel & Village
- **id:** `b42473bb-02c1-4640-84e9-8878799c59ec`
- **source:** onboarding
- **slug:** `hydra-club-hotel-village-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Dominella, 16, 84040 Marina di Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hydra-club-hotel-village-casal-velino
- **sito:** https://www.hydraclub.com/
- **Google Maps:** https://maps.google.com/?cid=8389521379727329457&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hydra-club-hotel-village-casal-velino.it.html

### 29. L'Oasi b&b di Silvia Scarpa
- **id:** `4ac23b3c-7d9c-4072-a7fc-8e4235379272`
- **source:** onboarding
- **slug:** `l-oasi-b-b-di-silvia-scarpa-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Monticelli, 18, 84040 Casal Velino (SA)
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-b-b-di-silvia-scarpa-casal-velino
- **sito:** https://www.hotelscheck-in.com/loasibnbdisilviascarpa/it/
- **Google Maps:** https://maps.google.com/?cid=1799887339636400726&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-b-b-di-silvia-scarpa-casal-velino.it.html

### 30. L'Oasi del Fauno Country House
- **id:** `c3999fbf-d16a-4628-ace0-4b70ee69638a`
- **source:** onboarding
- **slug:** `l-oasi-del-fauno-country-house-casal-velino`
- **città:** Casal Velino
- **indirizzo:** Via Varco della Spina, 84040 Casal Velino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-del-fauno-country-house-casal-velino
- **sito:** http://www.oasidelfauno.com/
- **Google Maps:** https://maps.google.com/?cid=10051657162104076115&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-del-fauno-country-house-casal-velino.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

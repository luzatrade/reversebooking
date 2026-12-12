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

## Batch 617 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Calajo Resort
- **id:** `22317bf8-e3fe-4d6e-b0da-3088a9d5b784`
- **source:** onboarding
- **slug:** `calajo-resort-trappeto`
- **città:** Trappeto
- **indirizzo:** SS113, Contrada S. Cataldo, 90040 Trappeto PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/calajo-resort-trappeto
- **sito:** https://www.instagram.com/calajo_resort
- **Google Maps:** https://maps.google.com/?cid=11612744789614090478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/calajo-resort-trappeto.it.html

### 2. B&B La Collina di Peppino
- **id:** `9f46173a-fe0e-4736-9565-eb6474684815`
- **source:** onboarding
- **slug:** `b-b-la-collina-di-peppino-trasacco`
- **città:** Trasacco
- **indirizzo:** SP 19 km 16.800, 67059 Trasacco AQ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-collina-di-peppino-trasacco
- **sito:** http://www.lacollinadipeppino.com/
- **Google Maps:** https://maps.google.com/?cid=13315381208831214042&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-collina-di-peppino-trasacco.it.html

### 3. Hotel Ristorante Bar Pizzeria Trilago
- **id:** `21a8d3ee-9542-4f87-92c9-9756763d3040`
- **source:** onboarding
- **slug:** `hotel-ristorante-bar-pizzeria-trilago-trasaghis`
- **città:** Trasaghis
- **indirizzo:** Via Interneppo, 2, 33010 Trasaghis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-bar-pizzeria-trilago-trasaghis
- **sito:** http://www.trilago.it/
- **Google Maps:** https://maps.google.com/?cid=3937424624336344022&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-bar-pizzeria-trilago-trasaghis.it.html

### 4. Lago 3 Comuni Camping
- **id:** `5b1256a2-b6f9-43b5-9e53-657184823de0`
- **source:** onboarding
- **slug:** `lago-3-comuni-camping-trasaghis`
- **città:** Trasaghis
- **indirizzo:** Via Tolmezzo, 52, 33010 Trasaghis UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lago-3-comuni-camping-trasaghis
- **sito:** http://www.lago3comuni.com/
- **Google Maps:** https://maps.google.com/?cid=16492017227296294340&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lago-3-comuni-camping-trasaghis.it.html

### 5. EQ Hotel
- **id:** `bd34f675-727e-4558-8d92-de32e350aa84`
- **source:** onboarding
- **slug:** `eq-hotel-travagliato`
- **città:** Travagliato
- **indirizzo:** Via del Ferro, 7, 25039 Travagliato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eq-hotel-travagliato
- **sito:** https://www.eqhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5626375360309680335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eq-hotel-travagliato.it.html

### 6. Franciacorta Executive Resort
- **id:** `4358662a-da09-4272-8bdf-775c63b9a402`
- **source:** onboarding
- **slug:** `franciacorta-executive-resort-travagliato`
- **città:** Travagliato
- **indirizzo:** Via Chiari, 15/a, 25039 Travagliato BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/franciacorta-executive-resort-travagliato
- **sito:** https://franciacortaexecutiveresort.it/
- **Google Maps:** https://maps.google.com/?cid=2737530025855618262&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/franciacorta-executive-resort-travagliato.it.html

### 7. B&B I due Tigli
- **id:** `ebefa202-cac8-4ceb-8327-129fcf899bc1`
- **source:** onboarding
- **slug:** `b-b-i-due-tigli-travedona-monate`
- **città:** Travedona-Monate
- **indirizzo:** Via Agostino Maretti, 39, 21028 Travedona-Monate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-due-tigli-travedona-monate
- **sito:** https://www.facebook.com/bbiduetigli
- **Google Maps:** https://maps.google.com/?cid=14990745397689650072&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-due-tigli-travedona-monate.it.html

### 8. Il gufo e il gatto del lago
- **id:** `90ff5afb-e66c-441a-bb4a-3228241a8a43`
- **source:** onboarding
- **slug:** `il-gufo-e-il-gatto-del-lago-travedona-monate`
- **città:** Travedona-Monate
- **indirizzo:** Via del Castello, 44, 21028 Travedona-Monate VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-gufo-e-il-gatto-del-lago-travedona-monate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6666533503719800986&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-gufo-e-il-gatto-del-lago-travedona-monate.it.html

### 9. Albergo Ristorante Miniere
- **id:** `935100b2-33f6-40a5-90cf-6e6a641100b0`
- **source:** onboarding
- **slug:** `albergo-ristorante-miniere-traversella`
- **città:** Traversella
- **indirizzo:** Piazza Martiri 1944, 4, 10080 Traversella TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-miniere-traversella
- **sito:** http://www.albergominiere.com/
- **Google Maps:** https://maps.google.com/?cid=16790723786086666005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-miniere-traversella.it.html

### 10. B&B San Giorgio
- **id:** `84aaef26-b718-4350-82f4-bc6ae585dc3d`
- **source:** onboarding
- **slug:** `b-b-san-giorgio-bibbiano`
- **città:** Traversetolo
- **indirizzo:** Via Mazzola, 8, 43029 Traversetolo PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-giorgio-bibbiano
- **sito:** http://www.bedbreakfastparma.it/
- **Google Maps:** https://maps.google.com/?cid=18009086238132161570&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-giorgio-bibbiano.it.html

### 11. Relais La Colombara
- **id:** `d8365105-d1ea-4b29-9272-a2358985d4c2`
- **source:** onboarding
- **slug:** `relais-la-colombara-travo`
- **città:** Travo
- **indirizzo:** Frazione Pigazzano, 29020 Travo PC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-la-colombara-travo
- **sito:** http://www.relaiscolombara.it/
- **Google Maps:** https://maps.google.com/?cid=14325547674642952609&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-la-colombara-travo.it.html

### 12. Albergo Hotel Stellato
- **id:** `a0bf8f80-171d-4693-a5a3-9f2039bc5710`
- **source:** onboarding
- **slug:** `albergo-hotel-stellato-trebisacce`
- **città:** Trebisacce
- **indirizzo:** Via Mandrale, 7, 87075 Trebisacce CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-hotel-stellato-trebisacce
- **sito:** http://hotelstellato.it/
- **Google Maps:** https://maps.google.com/?cid=12338577472382502583&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-hotel-stellato-trebisacce.it.html

### 13. Hotel Palace Miramare
- **id:** `fc44b12c-132d-451f-b9b7-a3e9892cd93c`
- **source:** onboarding
- **slug:** `hotel-palace-miramare-trebisacce`
- **città:** Trebisacce
- **indirizzo:** Viale Magna Grecia, 87075 Trebisacce CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palace-miramare-trebisacce
- **sito:** http://www.miramarepalacehotel.com/
- **Google Maps:** https://maps.google.com/?cid=18115176459966454589&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palace-miramare-trebisacce.it.html

### 14. Hotel Parnaso
- **id:** `412659e0-d72d-4c45-ae0c-3aaa0af5abcb`
- **source:** onboarding
- **slug:** `hotel-parnaso-trebisacce`
- **città:** Trebisacce
- **indirizzo:** Via Longo, 3, 87075 Trebisacce CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-parnaso-trebisacce
- **sito:** https://hotelparnaso.it/
- **Google Maps:** https://maps.google.com/?cid=12013949495477207622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-parnaso-trebisacce.it.html

### 15. LUDOGA' LUXURY SUITE
- **id:** `53f1a241-3fdc-40aa-a06a-3d167da7652f`
- **source:** onboarding
- **slug:** `ludoga-luxury-suite-trebisacce`
- **città:** Trebisacce
- **indirizzo:** Viale dei barcaioli, 1, 87075 Trebisacce CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ludoga-luxury-suite-trebisacce
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9430340449586009495&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ludoga-luxury-suite-trebisacce.it.html

### 16. Hotel Il Rosone S.r.l.
- **id:** `aea28791-cc82-4e42-878f-942fc97e04c5`
- **source:** onboarding
- **slug:** `hotel-il-rosone-s-r-l-trecase`
- **città:** Trecase
- **indirizzo:** Via delle Colonne, 2, 80040 Trecase NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-rosone-s-r-l-trecase
- **sito:** https://hotel-il-rosone.bellaitaliaholidays.top/
- **Google Maps:** https://maps.google.com/?cid=13322416061066944178&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-rosone-s-r-l-trecase.it.html

### 17. B&B L'Agrifoglio dell'Etna
- **id:** `4ab9be91-ab9e-4b79-a2b9-1b244743bbf4`
- **source:** onboarding
- **slug:** `b-b-l-agrifoglio-dell-etna-trecastagni`
- **città:** Trecastagni
- **indirizzo:** Via Principi di Villafranca, n°22/a, 95039 Trecastagni CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-agrifoglio-dell-etna-trecastagni
- **sito:** https://lagrifogliodelletna.flazio.com/home
- **Google Maps:** https://maps.google.com/?cid=7226096116940158681&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-agrifoglio-dell-etna-trecastagni.it.html

### 18. Agriturismo La Bisa
- **id:** `58182d20-433d-4def-bd66-ac7358238eaf`
- **source:** onboarding
- **slug:** `agriturismo-la-bisa-trecenta`
- **città:** Trecenta
- **indirizzo:** Via Tenuta Spalletti, 400, 45027 Trecenta RO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-bisa-trecenta
- **sito:** https://www.labisa.it/
- **Google Maps:** https://maps.google.com/?cid=8635793168785113841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-bisa-trecenta.it.html

### 19. Bed and Breakfast Corte Galo
- **id:** `26d6ce15-f62f-46b8-9c94-db35c78bc1e1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-corte-galo-tregnago`
- **città:** Tregnago
- **indirizzo:** Via Pagnaghe, 16/A, 37039 Tregnago VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-corte-galo-tregnago
- **sito:** http://www.cortegalo.it/
- **Google Maps:** https://maps.google.com/?cid=5796496802784374547&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-corte-galo-tregnago.it.html

### 20. AGRITURISMO IL CONFINE - Treia - Marche
- **id:** `290ae2fb-3836-4f3e-8947-09e630940ca1`
- **source:** onboarding
- **slug:** `agriturismo-il-confine-treia-marche-treia`
- **città:** Treia
- **indirizzo:** Contrada Schito, 85A, 62010 Treia MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-confine-treia-marche-treia
- **sito:** http://www.agriturismoilconfine.it/
- **Google Maps:** https://maps.google.com/?cid=87177993990484542&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-confine-treia-marche-treia.it.html

### 21. Hotel Grimaldi
- **id:** `f95ec5af-8855-4062-93f9-074db2f3c12e`
- **source:** onboarding
- **slug:** `hotel-grimaldi-treia`
- **città:** Treia
- **indirizzo:** Corso Italia Libera, 9, 62010 Treia MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-grimaldi-treia
- **sito:** https://grimaldi.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=4422311646187087186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-grimaldi-treia.it.html

### 22. OH! Outdoor Hostel San Lorenzo
- **id:** `6f6ce0a5-bcd5-4731-9942-6eb5c1682f18`
- **source:** onboarding
- **slug:** `oh-outdoor-hostel-san-lorenzo-treia`
- **città:** Treia
- **indirizzo:** Contrada S. Lorenzo, 13, 62010 Treia MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/oh-outdoor-hostel-san-lorenzo-treia
- **sito:** https://ohsanlorenzo.it/
- **Google Maps:** https://maps.google.com/?cid=16133303793231045675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/oh-outdoor-hostel-san-lorenzo-treia.it.html

### 23. Casa Remussi
- **id:** `a89b74e4-f14a-4eab-a9a0-f7d8805a1de9`
- **source:** onboarding
- **slug:** `casa-remussi-treiso`
- **città:** Treiso
- **indirizzo:** Via Meruzzano, 8, 12050 Treiso CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-remussi-treiso
- **sito:** http://www.casaremussi.it/
- **Google Maps:** https://maps.google.com/?cid=1810838418473411881&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-remussi-treiso.it.html

### 24. Dai Grésy
- **id:** `ffc1bddd-0caa-412b-ae0f-002843bd191d`
- **source:** onboarding
- **slug:** `dai-gresy-treiso`
- **città:** Treiso
- **indirizzo:** Via Vincenzo Giacosa, 19, 12050 Treiso CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dai-gresy-treiso
- **sito:** http://www.daigresy.com/
- **Google Maps:** https://maps.google.com/?cid=15917545134454059989&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dai-gresy-treiso.it.html

### 25. B&B Le Antiche Cisterne
- **id:** `4a84c7f6-68b7-4e6f-ac97-6772f534a1d8`
- **source:** onboarding
- **slug:** `b-b-le-antiche-cisterne-tremestieri-etneo`
- **città:** Tremestieri Etneo
- **indirizzo:** Via Salvatore Quasimodo, 14, 95030 Tremestieri Etneo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-antiche-cisterne-tremestieri-etneo
- **sito:** http://www.leantichecisterne.it/
- **Google Maps:** https://maps.google.com/?cid=4598514631223038567&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-antiche-cisterne-tremestieri-etneo.it.html

### 26. Etna Country
- **id:** `9a4655e0-89e8-4efd-9746-3995c52b2953`
- **source:** onboarding
- **slug:** `etna-country-tremestieri-etneo`
- **città:** Tremestieri Etneo
- **indirizzo:** Via Etnea, 396, 95030 Tremestieri Etneo CT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/etna-country-tremestieri-etneo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7261007666635641082&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/etna-country-tremestieri-etneo.it.html

### 27. Albergo Ristorante Lavedo
- **id:** `7a4ec478-9dcc-4324-83ed-d5d33a3e410c`
- **source:** onboarding
- **slug:** `albergo-ristorante-lavedo-tremezzina`
- **città:** Tremezzina
- **indirizzo:** Via Lavedo, 1, 22016 Tremezzina CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-lavedo-tremezzina
- **sito:** http://www.albergolavedo.com/
- **Google Maps:** https://maps.google.com/?cid=15414369410558991282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-lavedo-tremezzina.it.html

### 28. Casa Lumaca B&B di Charme
- **id:** `8975d8f2-4714-45b6-ab72-9ba7dd6c1c20`
- **source:** onboarding
- **slug:** `casa-lumaca-b-b-di-charme-tremezzina`
- **città:** Tremezzina
- **indirizzo:** Via Tommaso Grossi, 3, 22019 Tremezzina CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-lumaca-b-b-di-charme-tremezzina
- **sito:** http://www.casalumaca.com/
- **Google Maps:** https://maps.google.com/?cid=13839492074773951680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-lumaca-b-b-di-charme-tremezzina.it.html

### 29. Grand Hotel Tremezzo
- **id:** `eb7172c4-6891-4295-93d0-8201e2b1587a`
- **source:** onboarding
- **slug:** `grand-hotel-tremezzo-lake-como`
- **città:** Tremezzina
- **indirizzo:** Via Regina 8, 22010 Tremezzina (CO), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/grand-hotel-tremezzo-lake-como
- **sito:** https://www.grandhoteltremezzo.com
- **Google Maps:** https://www.google.com/maps/place/?q=place_id:ChIJ7_uuAswihEcRVIzteVsHb98
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/grand-hotel-tremezzo-lake-como.it.html

### 30. Aia Resort
- **id:** `ec7c311c-fcee-42c1-97e5-4ebc98ac6eb3`
- **source:** onboarding
- **slug:** `aia-resort-trentinara`
- **città:** Trentinara
- **indirizzo:** 84070 Trentinara SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aia-resort-trentinara
- **sito:** http://www.aiaresort.it/
- **Google Maps:** https://maps.google.com/?cid=12067157189842717163&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aia-resort-trentinara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

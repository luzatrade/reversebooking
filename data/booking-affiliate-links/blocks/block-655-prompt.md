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

## Batch 655 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Locanda al Sole
- **id:** `21666c89-ff46-4cfb-8afd-11f99b9b0475`
- **source:** onboarding
- **slug:** `b-b-locanda-al-sole-agugliaro`
- **città:** Vo'
- **indirizzo:** Piazza Liberazione, 200, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-locanda-al-sole-agugliaro
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3125586894541579895&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-locanda-al-sole-agugliaro.it.html

### 2. La Pioppa
- **id:** `6d8a0508-a975-43de-bed8-07f6a86acb3d`
- **source:** onboarding
- **slug:** `la-pioppa-vo`
- **città:** Vo'
- **indirizzo:** Via Mattiette, 219, 35030 Vo' PD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pioppa-vo
- **sito:** https://www.lapioppaagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=1990687307978165953&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pioppa-vo.it.html

### 3. Atelier Guest House
- **id:** `595f3b11-5e33-4ba5-ae37-cd637c531f46`
- **source:** onboarding
- **slug:** `atelier-guest-house-voghera`
- **città:** Voghera
- **indirizzo:** Viale Carlo Marx, 15, 27058 Voghera PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/atelier-guest-house-voghera
- **sito:** https://staynow.eu/atelier-voghera/
- **Google Maps:** https://maps.google.com/?cid=1162592033427412650&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/atelier-guest-house-voghera.it.html

### 4. Cowboys' Guest Ranch
- **id:** `c28b6d57-2423-418c-aecf-2ffcc9b42e02`
- **source:** onboarding
- **slug:** `cowboys-guest-ranch-voghera`
- **città:** Voghera
- **indirizzo:** Via Tullio Morato, 18, 27058 Voghera PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cowboys-guest-ranch-voghera
- **sito:** http://www.cowboys.it/
- **Google Maps:** https://maps.google.com/?cid=8687067622650110543&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cowboys-guest-ranch-voghera.it.html

### 5. Suite Vogue Sforza
- **id:** `8c3bbe5e-6d78-49c9-8437-2601b08d3be1`
- **source:** onboarding
- **slug:** `suite-vogue-sforza-voghera`
- **città:** Voghera
- **indirizzo:** Via Carolina Agata Bellocchio, 28, 27058 Voghera PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/suite-vogue-sforza-voghera
- **sito:** http://www.suitevogue.com/
- **Google Maps:** https://maps.google.com/?cid=13488289501080847630&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/suite-vogue-sforza-voghera.it.html

### 6. Motel Monterosa
- **id:** `d89141e4-3951-4a7d-bca5-9ce930339040`
- **source:** onboarding
- **slug:** `motel-monterosa-vogogna`
- **città:** Vogogna
- **indirizzo:** Via Nazionale Dresio, 247, 28805 Vogogna VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/motel-monterosa-vogogna
- **sito:** http://www.motelmonterosa.it/
- **Google Maps:** https://maps.google.com/?cid=10636868486032000962&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/motel-monterosa-vogogna.it.html

### 7. Ro agriMaison
- **id:** `4c6265e5-5735-445b-a210-669d40b85ed8`
- **source:** onboarding
- **slug:** `ro-agrimaison-volla`
- **città:** Volla
- **indirizzo:** V9P2+9GR, 80040 Volla NA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ro-agrimaison-volla
- **sito:** http://www.roagrimaison.com/
- **Google Maps:** https://maps.google.com/?cid=1689857169745392321&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ro-agrimaison-volla.it.html

### 8. La Corte Nascosta Volpedo
- **id:** `9025edbe-86fd-4746-824e-093587a229f3`
- **source:** onboarding
- **slug:** `la-corte-nascosta-volpedo-volpedo`
- **città:** Volpedo
- **indirizzo:** Frazione Cà Barbieri, 8, 15059 Volpedo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-nascosta-volpedo-volpedo
- **sito:** http://www.cortenascosta.com/
- **Google Maps:** https://maps.google.com/?cid=5043677962677653217&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-nascosta-volpedo-volpedo.it.html

### 9. Volpedo Hostel
- **id:** `48e9c07b-d8b7-4ade-ba0f-6a7194bf9edd`
- **source:** onboarding
- **slug:** `volpedo-hostel-volpedo`
- **città:** Volpedo
- **indirizzo:** Via Giuseppe Mazzini, 32, 15059 Volpedo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/volpedo-hostel-volpedo
- **sito:** https://www.volpedohostel.com/
- **Google Maps:** https://maps.google.com/?cid=7027859109435299036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/volpedo-hostel-volpedo.it.html

### 10. Albergo Martin
- **id:** `75b1ab12-1c90-4748-9dac-a8c457bd26b1`
- **source:** onboarding
- **slug:** `albergo-martin-volpiano`
- **città:** Volpiano
- **indirizzo:** Via Giuseppe Raimondo, 16, 10088 Volpiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-martin-volpiano
- **sito:** http://www.realcateringbanqueting.com
- **Google Maps:** https://maps.google.com/?cid=10962274201949968877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-martin-volpiano.it.html

### 11. Hotel Verdina 2.0 SRL
- **id:** `d469b863-afe6-4fb4-a641-7ecbe505a64c`
- **source:** onboarding
- **slug:** `hotel-verdina-2-0-srl-volpiano`
- **città:** Volpiano
- **indirizzo:** Via Pisa, 69, 10088 Volpiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verdina-2-0-srl-volpiano
- **sito:** http://verdinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=10636710813864849536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verdina-2-0-srl-volpiano.it.html

### 12. Via Casne 2 - Affitti brevi
- **id:** `93cc1e17-95a5-4a2e-a938-58a7aeb4efa7`
- **source:** onboarding
- **slug:** `via-casne-2-affitti-brevi-volpiano`
- **città:** Volpiano
- **indirizzo:** Via Casne, 2, 10088 Volpiano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/via-casne-2-affitti-brevi-volpiano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15847457358577999623&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/via-casne-2-affitti-brevi-volpiano.it.html

### 13. La Casa di Nonna Fò
- **id:** `98296d2f-3fa3-44ca-b7f7-3f3ffa53978f`
- **source:** onboarding
- **slug:** `la-casa-di-nonna-fo-voltaggio`
- **città:** Voltaggio
- **indirizzo:** 2, Via Cesare Anfosso, 30, 15060 Voltaggio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-nonna-fo-voltaggio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10212825262861303327&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-nonna-fo-voltaggio.it.html

### 14. Le stanze dei Visconti
- **id:** `da902140-79e0-480c-b6c4-d647a347fed9`
- **source:** onboarding
- **slug:** `le-stanze-dei-visconti-voltaggio`
- **città:** Voltaggio
- **indirizzo:** Via Cesare Anfosso, 67, 15060 Voltaggio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-dei-visconti-voltaggio
- **sito:** http://www.residenceviscontivoltaggio.it/
- **Google Maps:** https://maps.google.com/?cid=12060611252778064685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-dei-visconti-voltaggio.it.html

### 15. Ostello Voltaggio
- **id:** `249d8a10-9046-48b0-872b-e39d5a9e0ee3`
- **source:** onboarding
- **slug:** `ostello-voltaggio-voltaggio`
- **città:** Voltaggio
- **indirizzo:** Piazza de Ferrari, 1, 15060 Voltaggio AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-voltaggio-voltaggio
- **sito:** https://ostello-voltaggio.italiapaesaggiviaggi.top/
- **Google Maps:** https://maps.google.com/?cid=8141324836490455003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-voltaggio-voltaggio.it.html

### 16. HOTEL STELLA ALPINA
- **id:** `a50ace35-1726-4a62-8e09-b70e3dae0cfc`
- **source:** onboarding
- **slug:** `hotel-stella-alpina-voltago-agordino`
- **città:** Voltago Agordino
- **indirizzo:** Via Roma, 1, 32020 Voltago Agordino BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stella-alpina-voltago-agordino
- **sito:** http://www.hotelstellaalpina.org/
- **Google Maps:** https://maps.google.com/?cid=1261983336592549997&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stella-alpina-voltago-agordino.it.html

### 17. B&B Al Belvedere
- **id:** `eff1acaf-b767-4c03-a0df-8da1a01a862e`
- **source:** onboarding
- **slug:** `b-b-al-belvedere-volturino`
- **città:** Volturino
- **indirizzo:** Via Giuseppe Verdi, 54, 71030 Volturino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-belvedere-volturino
- **sito:** https://www.bbalbelvedere.it/
- **Google Maps:** https://maps.google.com/?cid=14263877701788773172&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-belvedere-volturino.it.html

### 18. La Balconata Ristorante - Pizzeria - Hotel diffusion
- **id:** `b9f0fa47-1a1e-41a7-bfb5-69c1a75bfee5`
- **source:** onboarding
- **slug:** `la-balconata-ristorante-pizzeria-hotel-diffusion-volturino`
- **città:** Volturino
- **indirizzo:** Via XXIV Maggio, 6, 71030 Volturino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-balconata-ristorante-pizzeria-hotel-diffusion-volturino
- **sito:** https://labalconata.it/
- **Google Maps:** https://maps.google.com/?cid=17733306493417527085&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-balconata-ristorante-pizzeria-hotel-diffusion-volturino.it.html

### 19. Relais San Marco Luxury Guest House
- **id:** `8d34e158-06cc-4a6c-9e41-472ba851adcd`
- **source:** onboarding
- **slug:** `relais-san-marco-luxury-guest-house-volturino`
- **città:** Volturino
- **indirizzo:** Via S. Marco, 4, 71030 Volturino FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-san-marco-luxury-guest-house-volturino
- **sito:** https://stayspot.eu/relais-san-marco-luxury-guest-house-volturino
- **Google Maps:** https://maps.google.com/?cid=17661385288589019440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-san-marco-luxury-guest-house-volturino.it.html

### 20. Hotel Torino TENUTA CANTA
- **id:** `8cb492db-362e-4723-84b1-126cfbbaa063`
- **source:** onboarding
- **slug:** `hotel-torino-tenuta-canta-volvera`
- **città:** Volvera
- **indirizzo:** XGG7+F8, 10040 Volvera TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torino-tenuta-canta-volvera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3296750813551695335&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torino-tenuta-canta-volvera.it.html

### 21. B&B Francesca
- **id:** `6884bc27-5ff7-4f8d-888a-64dad06e7f78`
- **source:** onboarding
- **slug:** `b-b-francesca-zagarise`
- **città:** Zagarise
- **indirizzo:** Località, Contrada Carrozzino, 88050 Zagarise CZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-francesca-zagarise
- **sito:** https://www.instagram.com/ristorantecarrozzino/
- **Google Maps:** https://maps.google.com/?cid=12557679583482898386&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-francesca-zagarise.it.html

### 22. Affittacamere L'Aurora
- **id:** `ab035f33-7c8e-4810-92cb-25cbc3dacbdc`
- **source:** onboarding
- **slug:** `affittacamere-l-aurora-zagarolo`
- **città:** Zagarolo
- **indirizzo:** V.le Ungheria, 84, 00039 Zagarolo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-l-aurora-zagarolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14653915087754346568&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-l-aurora-zagarolo.it.html

### 23. B&B Borgo San Martino
- **id:** `f57670e8-b9b8-44e0-af21-3fcb8f05be0b`
- **source:** onboarding
- **slug:** `b-b-borgo-san-martino-borgo-san-martino-2`
- **città:** Zagarolo
- **indirizzo:** Borgo S. Martino, 182, 00039 Zagarolo RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-borgo-san-martino-borgo-san-martino-2
- **sito:** https://www.booking.com/Share-AuKzc2
- **Google Maps:** https://maps.google.com/?cid=3915408387991408536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-borgo-san-martino-borgo-san-martino-2.it.html

### 24. Aramoni B&B
- **id:** `ed8ffc81-ae9f-40f2-acc0-86c6b5b29406`
- **source:** onboarding
- **slug:** `aramoni-b-b-zambrone`
- **città:** Zambrone
- **indirizzo:** Via Corrado Alvaro, 13, 89868 Zambrone VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aramoni-b-b-zambrone
- **sito:** https://www.calabriadreams.it/
- **Google Maps:** https://maps.google.com/?cid=13089101197990962322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aramoni-b-b-zambrone.it.html

### 25. Hotel La Praia
- **id:** `842d2dfb-0b0a-457e-b7da-d4998dc55766`
- **source:** onboarding
- **slug:** `hotel-la-praia-zambrone`
- **città:** Zambrone
- **indirizzo:** Via del Mare, 18, 89868 Zambrone VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-praia-zambrone
- **sito:** http://www.lapraia.it/
- **Google Maps:** https://maps.google.com/?cid=3190497043007488555&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-praia-zambrone.it.html

### 26. Hotel Scoglio del Leone
- **id:** `c26c17e3-4c38-458e-a97d-9f892733f064`
- **source:** onboarding
- **slug:** `hotel-scoglio-del-leone-zambrone`
- **città:** Zambrone
- **indirizzo:** Via Marina, 89868 Zambrone VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-scoglio-del-leone-zambrone
- **sito:** http://www.scogliodelleone.it/
- **Google Maps:** https://maps.google.com/?cid=15742165969169521559&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-scoglio-del-leone-zambrone.it.html

### 27. La Valle Verde
- **id:** `5b01268b-2607-47a4-9d97-39af3f5fbacb`
- **source:** onboarding
- **slug:** `la-valle-verde-zambrone`
- **città:** Zambrone
- **indirizzo:** contrada crita, 89868 Zambrone VV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-valle-verde-zambrone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10688677420985322139&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-valle-verde-zambrone.it.html

### 28. Il cortile da Tania
- **id:** `50799e20-6ea0-4416-91d2-cc47a3484f8f`
- **source:** onboarding
- **slug:** `il-cortile-da-tania-zanica`
- **città:** Zanica
- **indirizzo:** Via Libertà, 87, 24050 Zanica BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-da-tania-zanica
- **sito:** http://www.ilcortiledatania.com/
- **Google Maps:** https://maps.google.com/?cid=11297261455660504087&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-da-tania-zanica.it.html

### 29. Albergo Ristorante Baldazzi 1916 - Miele Restaurant
- **id:** `cc51e51b-06f6-47bc-8f44-730c6ba1be4f`
- **source:** onboarding
- **slug:** `albergo-ristorante-baldazzi-1916-miele-restauran-alta-val-tidone`
- **città:** Zavattarello
- **indirizzo:** Via Vittorio Emanuele, 54, 27059 Zavattarello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-baldazzi-1916-miele-restauran-alta-val-tidone
- **sito:** http://www.albergobaldazzi1916.it/
- **Google Maps:** https://maps.google.com/?cid=12794357037796205507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-baldazzi-1916-miele-restauran-alta-val-tidone.it.html

### 30. Bioagriturismo Olistico Valtidone Verde
- **id:** `6e7f6410-c6ab-4b13-ab12-797795b32484`
- **source:** onboarding
- **slug:** `bioagriturismo-olistico-valtidone-verde-alta-val-tidone`
- **città:** Zavattarello
- **indirizzo:** Casa Canevaro, 3, 27059 Zavattarello PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bioagriturismo-olistico-valtidone-verde-alta-val-tidone
- **sito:** http://www.valtidoneverde.it/
- **Google Maps:** https://maps.google.com/?cid=1848345397268129896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bioagriturismo-olistico-valtidone-verde-alta-val-tidone.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

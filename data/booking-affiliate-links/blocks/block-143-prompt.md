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

## Batch 143 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Garni Le Grigne
- **id:** `6642c8b2-d7fe-4d6f-b034-fb649b12ce9a`
- **source:** onboarding
- **slug:** `garni-le-grigne-barzio`
- **città:** Barzio
- **indirizzo:** Via ai Castagneti, 2, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garni-le-grigne-barzio
- **sito:** http://www.garnilegrigne.it/
- **Google Maps:** https://maps.google.com/?cid=12935507337129027874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garni-le-grigne-barzio.it.html

### 2. Hotel Ballestrin
- **id:** `e7618136-dc5e-40a9-baa4-50d57798d108`
- **source:** onboarding
- **slug:** `hotel-ballestrin-barzio`
- **città:** Barzio
- **indirizzo:** Via Coldogna, 1, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ballestrin-barzio
- **sito:** http://www.hotelballestrin.it/
- **Google Maps:** https://maps.google.com/?cid=17736968841228486528&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ballestrin-barzio.it.html

### 3. Hotel Vittoria
- **id:** `846d122b-e0ab-4996-83a0-acdc8eeb4207`
- **source:** onboarding
- **slug:** `hotel-vittoria-barzio`
- **città:** Barzio
- **indirizzo:** Via Roma, 31, 23816 Barzio LC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vittoria-barzio
- **sito:** http://www.hotelvittoriabarzio.it/
- **Google Maps:** https://maps.google.com/?cid=12002290490434069799&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vittoria-barzio.it.html

### 4. Passaparola Due Di Giordano Alfredo
- **id:** `449b5697-3aef-4ab2-88d0-110a8c584219`
- **source:** onboarding
- **slug:** `passaparola-due-di-giordano-alfredo-basaluzzo`
- **città:** Basaluzzo
- **indirizzo:** Via Novi, 26, 15060 Basaluzzo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/passaparola-due-di-giordano-alfredo-basaluzzo
- **sito:** http://passaparoladue.it/
- **Google Maps:** https://maps.google.com/?cid=8501951976420863492&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/passaparola-due-di-giordano-alfredo-basaluzzo.it.html

### 5. Agriturismo Borgo San Francesco
- **id:** `8a89d31f-920c-47af-988a-ac8e0ec95df5`
- **source:** onboarding
- **slug:** `agriturismo-borgo-san-francesco-bascap`
- **città:** Bascapè
- **indirizzo:** Via Borgo del Majno, 1, 20079 Cascina Colombaia MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-san-francesco-bascap
- **sito:** https://www.agriturismosanfrancesco.net/
- **Google Maps:** https://maps.google.com/?cid=6423461231296272592&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-san-francesco-bascap.it.html

### 6. Agriturismo Tenuta Camillo
- **id:** `0919b366-7fb8-4715-8f55-c74d664af5ce`
- **source:** onboarding
- **slug:** `agriturismo-tenuta-camillo-bascap`
- **città:** Bascapè
- **indirizzo:** SP159, 27010 Bascapè PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tenuta-camillo-bascap
- **sito:** http://www.tenutacamillo.com/
- **Google Maps:** https://maps.google.com/?cid=15511746056103439268&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tenuta-camillo-bascap.it.html

### 7. AN Hotel Milano Melegnano
- **id:** `12e375ae-7d14-4e7e-a100-67c71a69f636`
- **source:** onboarding
- **slug:** `an-hotel-milano-melegnano-bascap`
- **città:** Bascapè
- **indirizzo:** Via Don Dossetti 2, 20074 Francolino MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/an-hotel-milano-melegnano-bascap
- **sito:** https://an-hotels.com/
- **Google Maps:** https://maps.google.com/?cid=17995779296243080219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/an-hotel-milano-melegnano-bascap.it.html

### 8. Hotel Majestic
- **id:** `003017ab-1998-4023-b98f-2ba25c4d486d`
- **source:** onboarding
- **slug:** `hotel-majestic-bascap`
- **città:** Bascapè
- **indirizzo:** Viale Lombardia, 48, 20098 Area Industriale MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-majestic-bascap
- **sito:** http://www.majestichotel.info/
- **Google Maps:** https://maps.google.com/?cid=4936390678052281815&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-majestic-bascap.it.html

### 9. Agriturismo La Quiete di Caiano
- **id:** `124feebf-ae84-4c9d-a2c0-9eb1ef051bec`
- **source:** onboarding
- **slug:** `agriturismo-la-quiete-di-caiano-baschi`
- **città:** Baschi
- **indirizzo:** Vocabolo Caiano, 166, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-quiete-di-caiano-baschi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2052738111945818879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-quiete-di-caiano-baschi.it.html

### 10. Agriturismo La Vite E L'ulivo
- **id:** `549e8ffe-5c3b-4fcb-9dd9-73c5356098f2`
- **source:** onboarding
- **slug:** `agriturismo-la-vite-e-l-ulivo-baschi`
- **città:** Baschi
- **indirizzo:** Vocabolo Montebello, 147, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-vite-e-l-ulivo-baschi
- **sito:** https://agriturismolaviteelulivo.it/sito/
- **Google Maps:** https://maps.google.com/?cid=3852372323367671680&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-vite-e-l-ulivo-baschi.it.html

### 11. Agriturismo Podere Acqualoreto
- **id:** `d48a5070-5765-4e25-a5dd-95dc8f90f9c2`
- **source:** onboarding
- **slug:** `agriturismo-podere-acqualoreto-baschi`
- **città:** Baschi
- **indirizzo:** Via Vocabolo Monneie, 24, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-acqualoreto-baschi
- **sito:** http://podereacqualoreto.com/
- **Google Maps:** https://maps.google.com/?cid=18219920350381044108&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-acqualoreto-baschi.it.html

### 12. B&B Dimora Paolina
- **id:** `e3b52a55-6a6e-42ba-85d3-22ae6eea29dc`
- **source:** onboarding
- **slug:** `b-b-dimora-paolina-baschi`
- **città:** Baschi
- **indirizzo:** Via Guglielmo Marconi, 5, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-dimora-paolina-baschi
- **sito:** http://www.dimorapaolina.it/
- **Google Maps:** https://maps.google.com/?cid=10363392500199667546&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-dimora-paolina-baschi.it.html

### 13. Casale al lago
- **id:** `5a10f38b-2bed-447b-b330-c91d23014cd7`
- **source:** onboarding
- **slug:** `casale-al-lago-baschi`
- **città:** Baschi
- **indirizzo:** vocabolo pomurlo nuovo 240, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casale-al-lago-baschi
- **sito:** https://www.casaleallago.com/
- **Google Maps:** https://maps.google.com/?cid=16739888711398576095&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casale-al-lago-baschi.it.html

### 14. Il Borgo Affitacamere
- **id:** `71ce706f-f6c6-4d3a-8774-cef5d5b3ea48`
- **source:** onboarding
- **slug:** `il-borgo-affitacamere-baschi`
- **città:** Baschi
- **indirizzo:** Via del Pericolo, 17, 01024 Castiglione In Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-borgo-affitacamere-baschi
- **sito:** https://luigicappelloni.wixsite.com/affittacamereilborgo
- **Google Maps:** https://maps.google.com/?cid=6084432961940971020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-borgo-affitacamere-baschi.it.html

### 15. L'OASI DEL RIPOSO - Affitta camere
- **id:** `95ae626d-8e85-42b1-8ba1-efe824b9c9e4`
- **source:** onboarding
- **slug:** `l-oasi-del-riposo-affitta-camere-baschi`
- **città:** Baschi
- **indirizzo:** Via Amelia, 46, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-oasi-del-riposo-affitta-camere-baschi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2678141728779759841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-oasi-del-riposo-affitta-camere-baschi.it.html

### 16. La casa di Gioia
- **id:** `88d71879-f002-4b0a-9539-511c318ab325`
- **source:** onboarding
- **slug:** `la-casa-di-gioia-baschi`
- **città:** Baschi
- **indirizzo:** Via 4 Novembre, 9, 01024 Castiglione In Teverina VT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-gioia-baschi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6201331449232235373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-gioia-baschi.it.html

### 17. La Gallinella Rossa - CIN IT055007C23Z030941
- **id:** `8a6b6114-572d-41a6-b239-34eb5ffbe897`
- **source:** onboarding
- **slug:** `la-gallinella-rossa-cin-it055007c23z030941-baschi`
- **città:** Baschi
- **indirizzo:** vocabolo casa delle monache, 84, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-gallinella-rossa-cin-it055007c23z030941-baschi
- **sito:** http://la-gallinella-rossa.com.es/
- **Google Maps:** https://maps.google.com/?cid=6172711776235690345&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-gallinella-rossa-cin-it055007c23z030941-baschi.it.html

### 18. La Luna di Emma
- **id:** `a6579751-051a-4ac1-bc3a-6713bbcf3f8d`
- **source:** onboarding
- **slug:** `la-luna-di-emma-baschi`
- **città:** Baschi
- **indirizzo:** Via del Boschetto, 12, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-luna-di-emma-baschi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1875128944409234043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-luna-di-emma-baschi.it.html

### 19. Le Macchie
- **id:** `160623ec-7ea2-4a7d-9696-119a679aed2f`
- **source:** onboarding
- **slug:** `le-macchie-baschi`
- **città:** Baschi
- **indirizzo:** Vocabolo Macchie, 143, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-macchie-baschi
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1083349603209776159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-macchie-baschi.it.html

### 20. PODERE BARBI (PODERE STUCCHIO)
- **id:** `927f6c7e-8f1c-499a-8e67-8811ac00b998`
- **source:** onboarding
- **slug:** `podere-barbi-podere-stucchio-baschi`
- **città:** Baschi
- **indirizzo:** Vocabolo Murotondo, 05023 Baschi TR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/podere-barbi-podere-stucchio-baschi
- **sito:** http://www.poderebarbi.com/
- **Google Maps:** https://maps.google.com/?cid=9766795966156942890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/podere-barbi-podere-stucchio-baschi.it.html

### 21. Agriturismo Zà Beata
- **id:** `709edb2b-01e5-425e-9be3-5c231d28effd`
- **source:** onboarding
- **slug:** `agriturismo-za-beata-basciano`
- **città:** Basciano
- **indirizzo:** 6 Contrada Centrella, Penna Sant'andrea, 64039 PENNA SANT_ANDREA TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-za-beata-basciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9969052300099064821&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-za-beata-basciano.it.html

### 22. B&B Il Girasole
- **id:** `d8c01369-c7a7-4e52-b4ee-5a8dcb8663b4`
- **source:** onboarding
- **slug:** `b-b-il-girasole-basciano`
- **città:** Basciano
- **indirizzo:** Frazione Villa Frio, 13, 64030 Basciano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-girasole-basciano
- **sito:** https://www.ilgirasoleabruzzo.it/
- **Google Maps:** https://maps.google.com/?cid=15015206449228190189&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-girasole-basciano.it.html

### 23. Corte dei Tini Relais & Ristorante
- **id:** `8943d034-8724-4738-8075-1a4a05cd85d8`
- **source:** onboarding
- **slug:** `corte-dei-tini-relais-ristorante-basciano`
- **città:** Basciano
- **indirizzo:** SS81, 64100 Villa Vomano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-tini-relais-ristorante-basciano
- **sito:** http://www.cortedeitini.com/
- **Google Maps:** https://maps.google.com/?cid=2846769018465150334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-tini-relais-ristorante-basciano.it.html

### 24. Hotel Podio
- **id:** `9cf081c4-0f6b-4d2b-994b-d94285996334`
- **source:** onboarding
- **slug:** `hotel-podio-basciano`
- **città:** Basciano
- **indirizzo:** Via del Cimitero, 64100 Poggio Cono TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-podio-basciano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1083359831237463029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-podio-basciano.it.html

### 25. La Casa di Gemma B&B
- **id:** `25d3857f-1c24-4dec-b39e-23b4c797e939`
- **source:** onboarding
- **slug:** `la-casa-di-gemma-b-b-basciano`
- **città:** Basciano
- **indirizzo:** via Guglielmo Marconi, 16, 64100 Villa Vomano TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-gemma-b-b-basciano
- **sito:** https://www.lacasadigemmabnb.it/it/
- **Google Maps:** https://maps.google.com/?cid=11719666602020672936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-gemma-b-b-basciano.it.html

### 26. La Villetta sul Mavone
- **id:** `41137143-80ed-4479-bec4-18e5818dcfad`
- **source:** onboarding
- **slug:** `la-villetta-sul-mavone-basciano`
- **città:** Basciano
- **indirizzo:** Via Casette, 11, 64042 Villa Petto TE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-villetta-sul-mavone-basciano
- **sito:** https://gueststay.eu/la-villetta-sul-mavone-villa-petto
- **Google Maps:** https://maps.google.com/?cid=17894995558511508860&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-villetta-sul-mavone-basciano.it.html

### 27. Albergo Ristorante Due Camini
- **id:** `c3549d11-f82b-4854-a0d8-9c9cfa2fd06a`
- **source:** onboarding
- **slug:** `albergo-ristorante-due-camini-baselga-di-pin`
- **città:** Baselga di Pinè
- **indirizzo:** SP66, 38042 Baselga di Piné TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-due-camini-baselga-di-pin
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7328283573126796491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-due-camini-baselga-di-pin.it.html

### 28. B&B Ristorante Edera
- **id:** `771a6bdc-1d2a-4d66-908a-b1a71237544c`
- **source:** onboarding
- **slug:** `b-b-ristorante-edera-baselga-di-pin`
- **città:** Baselga di Pinè
- **indirizzo:** Via Per Trento, 31, 38042 Baselga di Pinè TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ristorante-edera-baselga-di-pin
- **sito:** http://www.hotel-edera.it/
- **Google Maps:** https://maps.google.com/?cid=7098711612236841862&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ristorante-edera-baselga-di-pin.it.html

### 29. Bike Bed & Breakfast Mille Pini
- **id:** `7104fecf-fc3f-4022-8ebc-62d5c8f20f65`
- **source:** onboarding
- **slug:** `bike-bed-breakfast-mille-pini-baselga-di-pin`
- **città:** Baselga di Pinè
- **indirizzo:** Piazzetta Conti di Schreck, 23, 38042 Baselga di Piné TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bike-bed-breakfast-mille-pini-baselga-di-pin
- **sito:** http://www.bbmillepini.com/
- **Google Maps:** https://maps.google.com/?cid=2168873492389305963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bike-bed-breakfast-mille-pini-baselga-di-pin.it.html

### 30. Hotel SANTORSOLA - vacanza relax & trekking in trentino
- **id:** `db787b9b-a212-4f59-8ace-a7586afae253`
- **source:** onboarding
- **slug:** `hotel-santorsola-vacanza-relax-trekking-in-trent-baselga-di-pin`
- **città:** Baselga di Pinè
- **indirizzo:** Località Pintarei, 78/B, 38050 Sant'Orsola TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-santorsola-vacanza-relax-trekking-in-trent-baselga-di-pin
- **sito:** http://www.relaxhoteltrentino.it/
- **Google Maps:** https://maps.google.com/?cid=11719637671038121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-santorsola-vacanza-relax-trekking-in-trent-baselga-di-pin.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

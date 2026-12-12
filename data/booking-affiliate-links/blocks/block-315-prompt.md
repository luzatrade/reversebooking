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

## Batch 315 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Civico4
- **id:** `204508c2-cb8c-4635-8660-c5ab236dfe30`
- **source:** onboarding
- **slug:** `civico4-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Piazza del Donatore, 4, 31032 Conscio TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico4-casale-sul-sile
- **sito:** http://www.civico4.net/
- **Google Maps:** https://maps.google.com/?cid=22067700527845614&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico4-casale-sul-sile.it.html

### 2. Hotel Semi di Limone
- **id:** `f1dac4a8-c6a0-4f63-84fc-f1366ac83c79`
- **source:** onboarding
- **slug:** `hotel-semi-di-limone-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Via Giambattista Tiepolo, 20, 31021 Zona Industriale S.p.z. TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-semi-di-limone-casale-sul-sile
- **sito:** https://www.hotelsemidilimone.it/
- **Google Maps:** https://maps.google.com/?cid=3021254818032988322&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-semi-di-limone-casale-sul-sile.it.html

### 3. Villa Irene - luxury B&B
- **id:** `7ed2285e-11f4-48ec-bab5-d97055feaf2c`
- **source:** onboarding
- **slug:** `villa-irene-luxury-b-b-casale-sul-sile`
- **città:** Casale sul Sile
- **indirizzo:** Via Vecchia Trevigiana Lughignano, 32, 31032 Casale Sul Sile TV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-irene-luxury-b-b-casale-sul-sile
- **sito:** https://www.villairene.veneto.it/
- **Google Maps:** https://maps.google.com/?cid=6324805442611003073&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-irene-luxury-b-b-casale-sul-sile.it.html

### 4. B&B Ca' di Trittoni
- **id:** `ac18455e-7c67-431e-a193-6904b05b04d5`
- **source:** onboarding
- **slug:** `b-b-ca-di-trittoni-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Isonzo, 46, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ca-di-trittoni-casalecchio-di-reno
- **sito:** http://caditrittoni.it/
- **Google Maps:** https://maps.google.com/?cid=16471154687394393423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ca-di-trittoni-casalecchio-di-reno.it.html

### 5. B&B La Terrazza sul Reno
- **id:** `097b7078-6531-4e8d-9712-b7df21ba6fa5`
- **source:** onboarding
- **slug:** `b-b-la-terrazza-sul-reno-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via G. Mazzini, 6, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-terrazza-sul-reno-casalecchio-di-reno
- **sito:** https://www.facebook.com/profile.php?id=100092909144841
- **Google Maps:** https://maps.google.com/?cid=14737915438018820988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-terrazza-sul-reno-casalecchio-di-reno.it.html

### 6. B&B Le Stanze di Erika
- **id:** `ab4e0913-773d-49b1-8083-839510cd772c`
- **source:** onboarding
- **slug:** `b-b-le-stanze-di-erika-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via del Francia, 7, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-stanze-di-erika-casalecchio-di-reno
- **sito:** http://www.lestanzedierika.it/default.html
- **Google Maps:** https://maps.google.com/?cid=15955784439197500257&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-stanze-di-erika-casalecchio-di-reno.it.html

### 7. B&B Maison Magnani
- **id:** `9ca3b710-1c51-4151-8a15-3a1caf3d111c`
- **source:** onboarding
- **slug:** `b-b-maison-magnani-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Amerigo Vespucci, 8, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-maison-magnani-casalecchio-di-reno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1448148897024793470&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-maison-magnani-casalecchio-di-reno.it.html

### 8. Bed & Breakfast Chiusa di Casalecchio
- **id:** `1b247244-ddc6-41d9-b899-0d835db8c9e5`
- **source:** onboarding
- **slug:** `bed-breakfast-chiusa-di-casalecchio-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Filippo Turati, 3/piano terra, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-chiusa-di-casalecchio-casalecchio-di-reno
- **sito:** https://beb.it/chiusadicasalecchio/it/
- **Google Maps:** https://maps.google.com/?cid=10358918130318270678&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-chiusa-di-casalecchio-casalecchio-di-reno.it.html

### 9. Boutique Hotel Calzavecchio
- **id:** `30059b17-103b-407f-9c48-1657239a53fe`
- **source:** onboarding
- **slug:** `boutique-hotel-calzavecchio-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Calzavecchio, 1, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-calzavecchio-casalecchio-di-reno
- **sito:** http://www.hotelcalzavecchio.eu/
- **Google Maps:** https://maps.google.com/?cid=310574779704893238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-calzavecchio-casalecchio-di-reno.it.html

### 10. Casa Gardel Appartamento per brevi periodi Bed and breakfast
- **id:** `ce3d8808-5d4b-4dba-97a1-fe14d33b6637`
- **source:** onboarding
- **slug:** `casa-gardel-appartamento-per-brevi-periodi-bed-a-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via I Maggio, 7, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-gardel-appartamento-per-brevi-periodi-bed-a-casalecchio-di-reno
- **sito:** https://casa-gardel1.webnode.it/
- **Google Maps:** https://maps.google.com/?cid=4714276795536858624&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-gardel-appartamento-per-brevi-periodi-bed-a-casalecchio-di-reno.it.html

### 11. hotel naxos
- **id:** `6d6223bf-3f27-4d14-ae0d-23a1984fd889`
- **source:** onboarding
- **slug:** `hotel-naxos-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Bazzanese, 95/3, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-naxos-casalecchio-di-reno
- **sito:** https://www.taorminaristorante.it/hotel/
- **Google Maps:** https://maps.google.com/?cid=11283633944396989430&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-naxos-casalecchio-di-reno.it.html

### 12. Hotel San Martino Bologna
- **id:** `8432e3db-4469-4494-bf21-bf692a643ace`
- **source:** onboarding
- **slug:** `hotel-san-martino-bologna-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via Bazzanese, 7, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-martino-bologna-casalecchio-di-reno
- **sito:** https://nuovohotelsanmartino.it/
- **Google Maps:** https://maps.google.com/?cid=16732841906082061873&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-martino-bologna-casalecchio-di-reno.it.html

### 13. L'arte dell'accoglienza - B&B
- **id:** `3a6cc3c3-7673-497f-892f-c11d40f20517`
- **source:** onboarding
- **slug:** `l-arte-dell-accoglienza-b-b-casalecchio-di-reno`
- **città:** Casalecchio di Reno
- **indirizzo:** Via G. Garibaldi, 45, 40033 Casalecchio di Reno BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-arte-dell-accoglienza-b-b-casalecchio-di-reno
- **sito:** http://www.casalecchiobnb.it/
- **Google Maps:** https://maps.google.com/?cid=6173856536892354003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-arte-dell-accoglienza-b-b-casalecchio-di-reno.it.html

### 14. Cascina Galata
- **id:** `2dc33207-7199-4ad5-a27f-d6256925dfa0`
- **source:** onboarding
- **slug:** `cascina-galata-casaleggio-boiro`
- **città:** Casaleggio Boiro
- **indirizzo:** 15070 Casaleggio Boiro AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-galata-casaleggio-boiro
- **sito:** https://coastit.cyou/cascina-galata-nygxsu
- **Google Maps:** https://maps.google.com/?cid=2505645876194953539&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-galata-casaleggio-boiro.it.html

### 15. B&B Ametista Affittacamere
- **id:** `1575cd6c-f6d6-4a7a-8d69-66fe9e3bb647`
- **source:** onboarding
- **slug:** `b-b-ametista-affittacamere-casaleggio-novara`
- **città:** Casaleggio Novara
- **indirizzo:** Via Mameli, 2/o, 28060 Casaleggio Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-ametista-affittacamere-casaleggio-novara
- **sito:** http://ametistabnb.altervista.org/
- **Google Maps:** https://maps.google.com/?cid=15767635024881255464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-ametista-affittacamere-casaleggio-novara.it.html

### 16. Villa Cometa
- **id:** `e5ccd2e9-55c4-473e-876d-49371c35bfee`
- **source:** onboarding
- **slug:** `villa-cometa-casaleggio-novara`
- **città:** Casaleggio Novara
- **indirizzo:** Via Mameli, 28060 Casaleggio Novara NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-cometa-casaleggio-novara
- **sito:** http://www.villacometa.com/
- **Google Maps:** https://maps.google.com/?cid=11179592312488867062&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-cometa-casaleggio-novara.it.html

### 17. Agriturismo Le Cadabese
- **id:** `071fb386-2606-4e24-a753-bd72cea3cf0b`
- **source:** onboarding
- **slug:** `agriturismo-le-cadabese-casaleone`
- **città:** Casaleone
- **indirizzo:** Via Cadabese, 57, 37053 Asparetto VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-cadabese-casaleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9535006373452268819&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-cadabese-casaleone.it.html

### 18. Ai Tigli e La Casa Grande di Corte Italia
- **id:** `42938f1a-6481-4f36-9f03-910b42a02bc7`
- **source:** onboarding
- **slug:** `ai-tigli-e-la-casa-grande-di-corte-italia-casaleone`
- **città:** Casaleone
- **indirizzo:** Via Roma, 3, 37060 Sorgà VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-tigli-e-la-casa-grande-di-corte-italia-casaleone
- **sito:** http://www.aitigli.com/
- **Google Maps:** https://maps.google.com/?cid=4779436255996529320&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-tigli-e-la-casa-grande-di-corte-italia-casaleone.it.html

### 19. Bo Casa - Affittacamere B&B
- **id:** `57bfa7fa-00b9-4f8f-af26-490ff7addbc8`
- **source:** onboarding
- **slug:** `bo-casa-affittacamere-b-b-casaleone`
- **città:** Casaleone
- **indirizzo:** Via Venera, 1, 37052 Casaleone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bo-casa-affittacamere-b-b-casaleone
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12080550203493812832&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bo-casa-affittacamere-b-b-casaleone.it.html

### 20. Mulino Delle Valli - Hotel
- **id:** `ed364ead-2947-4a04-bcc7-31da865adeeb`
- **source:** onboarding
- **slug:** `mulino-delle-valli-hotel-casaleone`
- **città:** Casaleone
- **indirizzo:** Via Boldiere, 4, 37052 Casaleone VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mulino-delle-valli-hotel-casaleone
- **sito:** http://www.mulinodellevalli.it/
- **Google Maps:** https://maps.google.com/?cid=11571127600199294429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mulino-delle-valli-hotel-casaleone.it.html

### 21. Il Cortile guesthouse Affitti brevi
- **id:** `7a1e8346-5822-4c99-bfb0-d75798943bf8`
- **source:** onboarding
- **slug:** `il-cortile-guesthouse-affitti-brevi-casaletto-lodigiano`
- **città:** Casaletto Lodigiano
- **indirizzo:** Via Ceregallo, 3, 20070 San Zenone al Lambro MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-cortile-guesthouse-affitti-brevi-casaletto-lodigiano
- **sito:** https://www.ilcortileguesthouse.it/
- **Google Maps:** https://maps.google.com/?cid=2481152938185560478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-cortile-guesthouse-affitti-brevi-casaletto-lodigiano.it.html

### 22. Albergo Cavaliere
- **id:** `0d0e928f-33a9-4587-b22c-7640287df317`
- **source:** onboarding
- **slug:** `albergo-cavaliere-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Nazionale, 67, 84030 Caselle in Pittari SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cavaliere-casaletto-spartano
- **sito:** http://www.casellehotelcavaliere.it/
- **Google Maps:** https://maps.google.com/?cid=17834635035474002811&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cavaliere-casaletto-spartano.it.html

### 23. B & B Villa Rachele
- **id:** `cd5c20ad-cde8-4ec3-9e04-db4ed6d7a44f`
- **source:** onboarding
- **slug:** `b-b-villa-rachele-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Polito, 14, 84030 Casaletto Spartano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-rachele-casaletto-spartano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5483660993839519672&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-rachele-casaletto-spartano.it.html

### 24. Bed & Breakfast Rio Casaletto
- **id:** `8b962954-9954-4bda-a4f7-1a7a55ccdff1`
- **source:** onboarding
- **slug:** `bed-breakfast-rio-casaletto-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Nazionale, 180/a, 84030 Casaletto Spartano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-rio-casaletto-casaletto-spartano
- **sito:** http://rio-casaletto.org.es/
- **Google Maps:** https://maps.google.com/?cid=4245202666611498631&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-rio-casaletto-casaletto-spartano.it.html

### 25. Elios Residence Hotel
- **id:** `57961d1e-a9b9-4263-ae71-1a297e5602bc`
- **source:** onboarding
- **slug:** `elios-residence-hotel-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** V. Dante Alighieri, 84073 Fortino SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elios-residence-hotel-casaletto-spartano
- **sito:** http://www.eliosresidence.it/
- **Google Maps:** https://maps.google.com/?cid=7584120092078500366&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elios-residence-hotel-casaletto-spartano.it.html

### 26. Hotel Eden Park Cilento
- **id:** `36fa7b87-bee1-4e14-b7d1-451ebcab582f`
- **source:** onboarding
- **slug:** `hotel-eden-park-cilento-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Cantiere, 41/47, 84050 Capitello SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-eden-park-cilento-casaletto-spartano
- **sito:** http://www.hoteledenparkcilento.it/
- **Google Maps:** https://maps.google.com/?cid=105222144349640803&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-eden-park-cilento-casaletto-spartano.it.html

### 27. Palazzo Gallotti
- **id:** `801fc000-3e5b-4657-86be-8cb22b1977fe`
- **source:** onboarding
- **slug:** `palazzo-gallotti-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Nazionale, 19, 84030 Battaglia SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-gallotti-casaletto-spartano
- **sito:** https://palazzo-gallotti.italiadestinazioni.top/
- **Google Maps:** https://maps.google.com/?cid=8864038352497284564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-gallotti-casaletto-spartano.it.html

### 28. Palazzo Menghina
- **id:** `7eae45bd-5516-47ef-a282-c737148ba39b`
- **source:** onboarding
- **slug:** `palazzo-menghina-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Piazza municipio (via Roma, 2, 84030 Casaletto Spartano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-menghina-casaletto-spartano
- **sito:** https://palazzomenghina.it/
- **Google Maps:** https://maps.google.com/?cid=14187938590541851641&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-menghina-casaletto-spartano.it.html

### 29. Rosalinda Borgo Experience
- **id:** `efca896d-2e2c-4245-9be4-8c1da9091b4a`
- **source:** onboarding
- **slug:** `rosalinda-borgo-experience-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Corso Garibaldi, 2, 84030 Casaletto Spartano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosalinda-borgo-experience-casaletto-spartano
- **sito:** https://www.instagram.com/rosalinda_casalettospartano?igsh=MWg3ZXgxMW8weG15dA==&utm_source=qr
- **Google Maps:** https://maps.google.com/?cid=1797336159046147554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosalinda-borgo-experience-casaletto-spartano.it.html

### 30. Selice 9 B&b
- **id:** `f6b1d33f-cadc-4cd2-b75e-66a4ff476595`
- **source:** onboarding
- **slug:** `selice-9-b-b-casaletto-spartano`
- **città:** Casaletto Spartano
- **indirizzo:** Via Selice, 9, 84030 Casaletto Spartano SA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/selice-9-b-b-casaletto-spartano
- **sito:** https://www.instagram.com/selice9_bnb?utm_source=qr&igsh=YnNxYzR0MWIxZnli
- **Google Maps:** https://maps.google.com/?cid=12584255302641109263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/selice-9-b-b-casaletto-spartano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

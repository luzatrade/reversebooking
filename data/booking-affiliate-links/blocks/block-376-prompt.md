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

## Batch 376 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hotel Primavera
- **id:** `9a4dade3-d5f0-440a-aaf0-87804db333e2`
- **source:** onboarding
- **slug:** `hotel-primavera-desenzano-del-garda`
- **città:** Desenzano del Garda
- **indirizzo:** Viale Cavour, 36, 25015 Desenzano del Garda BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-primavera-desenzano-del-garda
- **sito:** https://www.hotelsandiamo.com/hotel-primavera/
- **Google Maps:** https://maps.google.com/?cid=9766022494289078665&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-primavera-desenzano-del-garda.it.html

### 2. Hotel Selide
- **id:** `794ae6d8-e583-4bc7-aceb-4d5efccdd480`
- **source:** onboarding
- **slug:** `hotel-selide-desio`
- **città:** Desio
- **indirizzo:** Via Giacomo Matteotti, 1, 20832 Desio MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-selide-desio
- **sito:** http://www.selide.it/
- **Google Maps:** https://maps.google.com/?cid=12637537351638705889&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-selide-desio.it.html

### 3. B&B ArteMare
- **id:** `7f0590a3-a3fe-407d-81cc-1df5955bea9b`
- **source:** onboarding
- **slug:** `b-b-artemare-diamante`
- **città:** Diamante
- **indirizzo:** C.DA, Via Pietra Rossa, 20, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-artemare-diamante
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8429455141796083914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-artemare-diamante.it.html

### 4. B&B Diamante Raro
- **id:** `eb56768d-6e42-41af-9747-a083b1c76a33`
- **source:** onboarding
- **slug:** `b-b-diamante-raro-diamante`
- **città:** Diamante
- **indirizzo:** Via Antonello da Messina, 51, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-diamante-raro-diamante
- **sito:** https://guestdesk.eu/bnb-diamante-raro-diamante
- **Google Maps:** https://maps.google.com/?cid=16953499313546647051&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-diamante-raro-diamante.it.html

### 5. B&B Il Viaggiatore
- **id:** `cc478f3e-9c31-4b96-93bd-ffdb5a195247`
- **source:** onboarding
- **slug:** `b-b-il-viaggiatore-diamante`
- **città:** Diamante
- **indirizzo:** Via Giovanni Verga, 18, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-viaggiatore-diamante
- **sito:** https://www.il-viaggiatore.com/
- **Google Maps:** https://maps.google.com/?cid=5020933783390252560&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-viaggiatore-diamante.it.html

### 6. B&B Stella Maris Di Salerno Giovanni
- **id:** `6d89af48-d46a-431f-b5e7-11f615cc8933`
- **source:** onboarding
- **slug:** `b-b-stella-maris-di-salerno-giovanni-diamante`
- **città:** Diamante
- **indirizzo:** Via Cavour, 12, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-maris-di-salerno-giovanni-diamante
- **sito:** http://www.stellamarisdiamante.it/
- **Google Maps:** https://maps.google.com/?cid=195757297982559874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-maris-di-salerno-giovanni-diamante.it.html

### 7. Beach Hotel
- **id:** `34705f18-ec66-431e-a34f-cd595d49ba7c`
- **source:** onboarding
- **slug:** `beach-hotel-diamante`
- **città:** Diamante
- **indirizzo:** Via Ibico, 2, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beach-hotel-diamante
- **sito:** http://www.beach-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=15343445051223716228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beach-hotel-diamante.it.html

### 8. Civico 66 B&B a Diamante Riviera dei Cedri, Calabria
- **id:** `2da47fd4-3506-4366-a915-70922b1464c5`
- **source:** onboarding
- **slug:** `civico-66-b-b-a-diamante-riviera-dei-cedri-calab-diamante`
- **città:** Diamante
- **indirizzo:** Via Bruxelles, 66, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-66-b-b-a-diamante-riviera-dei-cedri-calab-diamante
- **sito:** https://civico66.it/
- **Google Maps:** https://maps.google.com/?cid=998501797784087657&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-66-b-b-a-diamante-riviera-dei-cedri-calab-diamante.it.html

### 9. Hotel Cristina con piscina
- **id:** `f13c9be1-cb2f-4847-a31e-6872a8f7a294`
- **source:** onboarding
- **slug:** `hotel-cristina-con-piscina-diamante`
- **città:** Diamante
- **indirizzo:** Via Pietra Rossa, 24, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-cristina-con-piscina-diamante
- **sito:** http://www.cristinahotel.com/
- **Google Maps:** https://maps.google.com/?cid=3939187981128911277&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-cristina-con-piscina-diamante.it.html

### 10. Hotel Diadema Diamante
- **id:** `53d05686-6654-471a-9218-ca6909422a92`
- **source:** onboarding
- **slug:** `hotel-diadema-diamante-diamante`
- **città:** Diamante
- **indirizzo:** Via Poseidone, 135/a, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diadema-diamante-diamante
- **sito:** https://www.hoteldiadema.com/
- **Google Maps:** https://maps.google.com/?cid=16770987055553844272&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diadema-diamante-diamante.it.html

### 11. Hotel Diamond Residence
- **id:** `c7d0a81d-2d4c-4e2d-b576-c83732f96686`
- **source:** onboarding
- **slug:** `hotel-diamond-residence-diamante`
- **città:** Diamante
- **indirizzo:** Via della Madonnina, 4, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diamond-residence-diamante
- **sito:** http://www.diamondresidence.eu/
- **Google Maps:** https://maps.google.com/?cid=18118675625311468783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diamond-residence-diamante.it.html

### 12. Hotel La Cometa
- **id:** `d0881493-fd3a-40a0-ba12-a996e11c1cf9`
- **source:** onboarding
- **slug:** `hotel-la-cometa-diamante`
- **città:** Diamante
- **indirizzo:** Via Panoramica Loc. Ficazzana, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-cometa-diamante
- **sito:** https://www.hotelscheck-in.com/lacometadiamante/it/
- **Google Maps:** https://maps.google.com/?cid=1147294214893273288&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-cometa-diamante.it.html

### 13. Hotel Riviera Bleu
- **id:** `c8898000-83d0-4f84-87bc-89bc85432c0e`
- **source:** onboarding
- **slug:** `hotel-riviera-bleu-diamante`
- **città:** Diamante
- **indirizzo:** Via Poseidone, 8, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-riviera-bleu-diamante
- **sito:** https://www.hotelrivierableu.it/it/
- **Google Maps:** https://maps.google.com/?cid=14419014068556099586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-riviera-bleu-diamante.it.html

### 14. La Felce Imperial Hotel
- **id:** `b028389d-de58-44d5-bb10-a810fc4dbc28`
- **source:** onboarding
- **slug:** `la-felce-imperial-hotel-diamante`
- **città:** Diamante
- **indirizzo:** Via Panoramica, 77, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-felce-imperial-hotel-diamante
- **sito:** https://www.hotellafelce.it/
- **Google Maps:** https://maps.google.com/?cid=16223261538345334351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-felce-imperial-hotel-diamante.it.html

### 15. Leukos Home Relais Bed e Breakfast A DIAMANTE
- **id:** `698a6892-d32d-407d-ba78-ed3ecf4f6c1c`
- **source:** onboarding
- **slug:** `leukos-home-relais-bed-e-breakfast-a-diamante-diamante`
- **città:** Diamante
- **indirizzo:** Via Panoramica, 15, 87023 Diamante CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/leukos-home-relais-bed-e-breakfast-a-diamante-diamante
- **sito:** https://adhoctravel.it/leukos-bb-diamante/
- **Google Maps:** https://maps.google.com/?cid=11154655714449568035&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/leukos-home-relais-bed-e-breakfast-a-diamante-diamante.it.html

### 16. Agriturismo Cascina Rabalot
- **id:** `a12eaad8-b6a7-4e51-a828-ed99d3ebd7eb`
- **source:** onboarding
- **slug:** `agriturismo-cascina-rabalot-diano-d-alba`
- **città:** Diano d'Alba
- **indirizzo:** SP32, 12055 Diano d'Alba CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-rabalot-diano-d-alba
- **sito:** https://www.cascinarabalot.it/
- **Google Maps:** https://maps.google.com/?cid=14097177592164000227&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-rabalot-diano-d-alba.it.html

### 17. A’Mare - Luxury B&B Spa & Social Food
- **id:** `a0e4f145-ecc0-464d-8ade-39cd4417588b`
- **source:** onboarding
- **slug:** `a-mare-luxury-b-b-spa-social-food-diano-marina`
- **città:** Diano Marina
- **indirizzo:** Corso Europa, 82, 18013 Diano Marina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/a-mare-luxury-b-b-spa-social-food-diano-marina
- **sito:** https://www.dianomarinaluxuryrooms.it/
- **Google Maps:** https://maps.google.com/?cid=17252892265741631464&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/a-mare-luxury-b-b-spa-social-food-diano-marina.it.html

### 18. Hotel Caravelle
- **id:** `6acf6643-6ee7-4b23-8725-533e4fef8c44`
- **source:** onboarding
- **slug:** `hotel-caravelle-diano-marina`
- **città:** Diano Marina
- **indirizzo:** Via Sausette, 34, 18013 Diano Marina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-caravelle-diano-marina
- **sito:** https://www.hotelcaravelle.it/
- **Google Maps:** https://maps.google.com/?cid=4622573678143476438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-caravelle-diano-marina.it.html

### 19. Hotel Diano Marina
- **id:** `5793cbab-32bf-4a7f-9c09-b37c8cd8fc26`
- **source:** onboarding
- **slug:** `hotel-diano-marina-diano-marina`
- **città:** Diano Marina
- **indirizzo:** Via Generale Ardoino, 75, 18013 Diano Marina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diano-marina-diano-marina
- **sito:** https://www.hoteldianomarina.eu/
- **Google Maps:** https://maps.google.com/?cid=8203525860578584879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diano-marina-diano-marina.it.html

### 20. Hotel Tina
- **id:** `69d17101-e687-44aa-a0f0-3b5378132acc`
- **source:** onboarding
- **slug:** `hotel-tina-diano-marina`
- **città:** Diano Marina
- **indirizzo:** Viale Torino, 22, 18013 Diano Marina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tina-diano-marina
- **sito:** http://www.hoteltina.com/
- **Google Maps:** https://maps.google.com/?cid=8383998468403548675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tina-diano-marina.it.html

### 21. Hotel Villa Igea
- **id:** `694f16ab-9deb-4ab2-9c7f-a3fc89cbbd5b`
- **source:** onboarding
- **slug:** `hotel-villa-igea-diano-marina`
- **città:** Diano Marina
- **indirizzo:** Via Sant'Elmo, 1, 18013 Diano Marina IM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-igea-diano-marina
- **sito:** https://www.hotelvillaigea.com/
- **Google Maps:** https://maps.google.com/?cid=6848357388126762367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-igea-diano-marina.it.html

### 22. Alle Meridiane
- **id:** `4c2c2ff9-db19-48aa-9faa-b18a128f1e1b`
- **source:** onboarding
- **slug:** `alle-meridiane-dimaro-folgarida`
- **città:** Dimaro Folgarida
- **indirizzo:** Via alla Cros, 1, 38025 Dimaro Folgarida TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alle-meridiane-dimaro-folgarida
- **sito:** http://www.allemeridiane.it/
- **Google Maps:** https://maps.google.com/?cid=17321775342597122437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alle-meridiane-dimaro-folgarida.it.html

### 23. Hotel Diffuso - Garnì della Locanda Elisa
- **id:** `f40a0918-1e1a-4565-a77c-b6699dc0a8b4`
- **source:** onboarding
- **slug:** `hotel-diffuso-garni-della-locanda-elisa-dimaro-folgarida`
- **città:** Dimaro Folgarida
- **indirizzo:** Piazza Centrale, 11, 38025 Dimaro Folgarida TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-diffuso-garni-della-locanda-elisa-dimaro-folgarida
- **sito:** https://locandaelisa.it/
- **Google Maps:** https://maps.google.com/?cid=104594069552991622&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-diffuso-garni-della-locanda-elisa-dimaro-folgarida.it.html

### 24. Hotel Garni Meledrio
- **id:** `7ec5a94f-04ec-4279-a656-0639eb94eaf9`
- **source:** onboarding
- **slug:** `hotel-garni-meledrio-dimaro-folgarida`
- **città:** Dimaro Folgarida
- **indirizzo:** Via Campiglio, 24, 38025 Dimaro Folgarida TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-garni-meledrio-dimaro-folgarida
- **sito:** http://www.hotelmeledrio.it/
- **Google Maps:** https://maps.google.com/?cid=135545288402519619&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-garni-meledrio-dimaro-folgarida.it.html

### 25. mountain wave
- **id:** `aaaf223a-a745-4914-853d-877bd9b4a2ab`
- **source:** onboarding
- **slug:** `mountain-wave-dimaro-folgarida`
- **città:** Dimaro Folgarida
- **indirizzo:** Via Brescia, 53, 38025 Dimaro Folgarida TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mountain-wave-dimaro-folgarida
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8018078792697661828&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mountain-wave-dimaro-folgarida.it.html

### 26. CAMPURRA affittacamere
- **id:** `dfcd0631-a48d-4dc4-87f0-3d2efa4e03be`
- **source:** onboarding
- **slug:** `campurra-affittacamere-diso`
- **città:** Diso
- **indirizzo:** Via Benvenuto Cellini, 29, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/campurra-affittacamere-diso
- **sito:** http://www.campurra.com/
- **Google Maps:** https://maps.google.com/?cid=2579778292721292712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/campurra-affittacamere-diso.it.html

### 27. Casa Cardignan
- **id:** `9d2dc885-f8ab-4354-8c64-5c0666378d9a`
- **source:** onboarding
- **slug:** `casa-cardignan-diso`
- **città:** Diso
- **indirizzo:** Via Santi Filippo e Giacomo, 9, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-cardignan-diso
- **sito:** http://www.casacardignan.com
- **Google Maps:** https://maps.google.com/?cid=15061253202872002706&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-cardignan-diso.it.html

### 28. Eliados Casa Vacanze
- **id:** `c37995f4-f8b0-4915-aab0-f9ece10c22ce`
- **source:** onboarding
- **slug:** `eliados-casa-vacanze-diso`
- **città:** Diso
- **indirizzo:** Vicinale Doleo, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/eliados-casa-vacanze-diso
- **sito:** https://casaleeliados.it/
- **Google Maps:** https://maps.google.com/?cid=3555056962005376401&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/eliados-casa-vacanze-diso.it.html

### 29. PETRA. Charme a sud est
- **id:** `bbbac821-7fce-418d-9ce0-bac31a3a033b`
- **source:** onboarding
- **slug:** `petra-charme-a-sud-est-diso`
- **città:** Diso
- **indirizzo:** Via Vecchia Castiglione, 70, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/petra-charme-a-sud-est-diso
- **sito:** http://www.petrasudestcharme.com/
- **Google Maps:** https://maps.google.com/?cid=15467134986599552887&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/petra-charme-a-sud-est-diso.it.html

### 30. Trappitu Dei Settimi B&B
- **id:** `0c87d002-68e5-4aad-8ebb-25845d179188`
- **source:** onboarding
- **slug:** `trappitu-dei-settimi-b-b-diso`
- **città:** Diso
- **indirizzo:** Via Convento, 48, 73030 Diso LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trappitu-dei-settimi-b-b-diso
- **sito:** http://www.trappitudeisettimi.it/
- **Google Maps:** https://maps.google.com/?cid=15935619426317593602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trappitu-dei-settimi-b-b-diso.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

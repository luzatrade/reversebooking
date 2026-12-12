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

## Batch 231 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Brianteo Hotel Residence and Restaurant
- **id:** `db8dcb3a-12bf-44d9-8755-0e3437ebd19e`
- **source:** onboarding
- **slug:** `brianteo-hotel-residence-and-restaurant-burago-di-molgora`
- **città:** Burago di Molgora
- **indirizzo:** Via M. Luther King, 3/5, 20875 Burago di Molgora MB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/brianteo-hotel-residence-and-restaurant-burago-di-molgora
- **sito:** http://www.brianteo.it/
- **Google Maps:** https://maps.google.com/?cid=13937411678360428563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/brianteo-hotel-residence-and-restaurant-burago-di-molgora.it.html

### 2. B&B San Gregorio
- **id:** `81418697-70d0-44c3-abbb-935c4da399d8`
- **source:** onboarding
- **slug:** `b-b-san-gregorio-burcei`
- **città:** Burcei
- **indirizzo:** Via del Castagno, 14, 09048 San Gregorio CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-gregorio-burcei
- **sito:** http://bbsardinia.it/
- **Google Maps:** https://maps.google.com/?cid=1482885916042982394&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-gregorio-burcei.it.html

### 3. B&B Sette Fratelli IUN E4439
- **id:** `0476c0d1-cc26-4b38-b504-119c08e364f6`
- **source:** onboarding
- **slug:** `b-b-sette-fratelli-iun-e4439-burcei`
- **città:** Burcei
- **indirizzo:** Via dei Gerani, 19, 09048 Villaggio delle Mimose CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sette-fratelli-iun-e4439-burcei
- **sito:** https://www.bbsettefratelli.it/
- **Google Maps:** https://maps.google.com/?cid=35870759424609834&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sette-fratelli-iun-e4439-burcei.it.html

### 4. Free Zone Bed and Breakfast
- **id:** `fe9033db-c014-496c-b6b2-6c36f4d063fe`
- **source:** onboarding
- **slug:** `free-zone-bed-and-breakfast-burcei`
- **città:** Burcei
- **indirizzo:** Via del Corbezzolo, 13, 09040 L'annunziata CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/free-zone-bed-and-breakfast-burcei
- **sito:** https://www.freezonecastiadas.it/it/
- **Google Maps:** https://maps.google.com/?cid=15038801529924574381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/free-zone-bed-and-breakfast-burcei.it.html

### 5. Meravisola Costa Rei Affittacamere/Guesthouse/B&B
- **id:** `ce4cda62-ccc7-4d83-aeef-6df0169b21f4`
- **source:** onboarding
- **slug:** `meravisola-costa-rei-affittacamere-guesthouse-b-burcei`
- **città:** Burcei
- **indirizzo:** Via Sardegna, 23, 09040 Olia Speciosa CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meravisola-costa-rei-affittacamere-guesthouse-b-burcei
- **sito:** http://meravisolacostarei.com.es/
- **Google Maps:** https://maps.google.com/?cid=1488201141240505768&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meravisola-costa-rei-affittacamere-guesthouse-b-burcei.it.html

### 6. Sa Dom'è Malloru
- **id:** `b0027af9-41bc-4c4b-91d8-c77f37090358`
- **source:** onboarding
- **slug:** `sa-dom-e-malloru-burcei`
- **città:** Burcei
- **indirizzo:** Via delle Ciliegie, SNC, 09040 Burcei CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sa-dom-e-malloru-burcei
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13821238542284049034&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sa-dom-e-malloru-burcei.it.html

### 7. Beb casa anzelmo
- **id:** `c2e556f1-c82e-43cf-ad9e-1492eb0d5107`
- **source:** onboarding
- **slug:** `beb-casa-anzelmo-burgio`
- **città:** Burgio
- **indirizzo:** Via F. Crispi, 95, 92010 Burgio AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/beb-casa-anzelmo-burgio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6312219104191518258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/beb-casa-anzelmo-burgio.it.html

### 8. Casa Dei Sogni
- **id:** `b4d6a7e1-93aa-450d-9094-ccf7f6d42e88`
- **source:** onboarding
- **slug:** `casa-dei-sogni-burgio`
- **città:** Burgio
- **indirizzo:** 92010 Burgio AG, Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-dei-sogni-burgio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14980856158575237814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-dei-sogni-burgio.it.html

### 9. Pasu B&B
- **id:** `fad55576-969e-4352-a21c-912b09f5a75e`
- **source:** onboarding
- **slug:** `pasu-b-b-burgos`
- **città:** Burgos
- **indirizzo:** Via Guglielmo Marconi, 24, 07010 Burgos SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pasu-b-b-burgos
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2869064715842405684&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pasu-b-b-burgos.it.html

### 10. Bed And Breakfast la Taupinière
- **id:** `d44b2c7a-e55b-4889-adb3-f5415e2bbf15`
- **source:** onboarding
- **slug:** `bed-and-breakfast-la-taupiniere-buriasco`
- **città:** Buriasco
- **indirizzo:** Via Maestra Riva, 124, 10064 Riva TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-la-taupiniere-buriasco
- **sito:** http://www.bblataupiniere.it/
- **Google Maps:** https://maps.google.com/?cid=8897131927101488130&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-la-taupiniere-buriasco.it.html

### 11. Tenuta La Cascinetta
- **id:** `5e575e8c-68d0-46a7-89bd-6f656a67bd82`
- **source:** onboarding
- **slug:** `tenuta-la-cascinetta-buriasco`
- **città:** Buriasco
- **indirizzo:** Regione Rena, 10060 Buriasco TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-la-cascinetta-buriasco
- **sito:** http://tenutalacascinetta.it/
- **Google Maps:** https://maps.google.com/?cid=14498040848005326946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-la-cascinetta-buriasco.it.html

### 12. B&B Cascina Bedria
- **id:** `8056c0c0-ef76-4a40-bceb-800b864f2560`
- **source:** onboarding
- **slug:** `b-b-cascina-bedria-burolo`
- **città:** Burolo
- **indirizzo:** Via Maresco passare da Burolo, non da Chiaverano attenersi a, quest'indirizzo, 10010 Burolo TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cascina-bedria-burolo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9033466229138469851&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cascina-bedria-burolo.it.html

### 13. Agriturismo Terra e Cielo
- **id:** `09af6129-18b5-46bc-9e6a-fe535b7b4528`
- **source:** onboarding
- **slug:** `agriturismo-terra-e-cielo-busalla`
- **città:** Busalla
- **indirizzo:** Via Bellavista, 27, 16010 Serra Riccò GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terra-e-cielo-busalla
- **sito:** http://www.agriturismoterraecielo.it/
- **Google Maps:** https://maps.google.com/?cid=16924526964846631703&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terra-e-cielo-busalla.it.html

### 14. Albergo Garré
- **id:** `409f7caf-8ef2-4ea2-a8f3-e7c58c01bf84`
- **source:** onboarding
- **slug:** `albergo-garre-busalla`
- **città:** Busalla
- **indirizzo:** Località Prelo, 56/A, 16010 San Bartolomeo GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-garre-busalla
- **sito:** http://www.albergogarre.com/
- **Google Maps:** https://maps.google.com/?cid=13738202042259204276&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-garre-busalla.it.html

### 15. Albergo Gelsomino
- **id:** `cffa2513-c028-4cc0-a811-442f565cc1b6`
- **source:** onboarding
- **slug:** `albergo-gelsomino-busalla`
- **città:** Busalla
- **indirizzo:** Piazza San Rocco, 4, 16010 Serra Riccò GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-gelsomino-busalla
- **sito:** https://www.albergogelsomino.it/
- **Google Maps:** https://maps.google.com/?cid=8508385934374819554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-gelsomino-busalla.it.html

### 16. Albergo Ristorante Vittoria
- **id:** `8ab35be2-0f9b-4d4c-9fcf-d7cc3be32d44`
- **source:** onboarding
- **slug:** `albergo-ristorante-vittoria-busalla`
- **città:** Busalla
- **indirizzo:** Via Vittorio Veneto, 177, 16012 Busalla GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-vittoria-busalla
- **sito:** http://www.albergobarvittoria.it/
- **Google Maps:** https://maps.google.com/?cid=18225959339875617538&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-vittoria-busalla.it.html

### 17. B&B Casa Galletti
- **id:** `c0a12c4b-6ce4-4817-80e7-ba1194793791`
- **source:** onboarding
- **slug:** `b-b-casa-galletti-busalla`
- **città:** Busalla
- **indirizzo:** Via Martiri di Voltaggio, 22, 16012 Busalla GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-galletti-busalla
- **sito:** https://www.bebcasagalletti.it/
- **Google Maps:** https://maps.google.com/?cid=5961399740697740351&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-galletti-busalla.it.html

### 18. B&B Il Poggio
- **id:** `ff48702d-3e85-4c48-a13a-e1eb495f9a3e`
- **source:** onboarding
- **slug:** `b-b-il-poggio-busalla`
- **città:** Busalla
- **indirizzo:** Via Vecchia, 16012 Salvarezza GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-poggio-busalla
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=5072740858496173896&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-poggio-busalla.it.html

### 19. B&B La Moggia
- **id:** `175124d4-38ee-40dc-a1fe-e2e3ad7562bf`
- **source:** onboarding
- **slug:** `b-b-la-moggia-busalla`
- **città:** Busalla
- **indirizzo:** V. Giuseppe Levrero, 4, 16012 Busalla GE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-moggia-busalla
- **sito:** https://www.beblamoggiabusalla.it/
- **Google Maps:** https://maps.google.com/?cid=16717816391397263982&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-moggia-busalla.it.html

### 20. Agriturismo Tetto Garrone
- **id:** `daba86fd-8865-4ce6-a056-60bef407172e`
- **source:** onboarding
- **slug:** `agriturismo-tetto-garrone-busca`
- **città:** Busca
- **indirizzo:** Via della Campagna, 45, 12100 Roata Rossi CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-tetto-garrone-busca
- **sito:** http://www.tettogarrone.it/
- **Google Maps:** https://maps.google.com/?cid=4976258781507940184&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-tetto-garrone-busca.it.html

### 21. B&B Villa Antilia
- **id:** `c5a987af-52b0-426d-9432-b1866053e8df`
- **source:** onboarding
- **slug:** `b-b-villa-antilia-busca`
- **città:** Busca
- **indirizzo:** Via Vigne, 20, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-villa-antilia-busca
- **sito:** https://recommendedbyjiri.com/b-amp-b-villa-antilia-italy
- **Google Maps:** https://maps.google.com/?cid=2509741303925639753&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-villa-antilia-busca.it.html

### 22. B&B. l'uovo e la faina
- **id:** `4f9d1b4a-0fdf-429e-813c-94ebbe4402b5`
- **source:** onboarding
- **slug:** `b-b-l-uovo-e-la-faina-busca`
- **città:** Busca
- **indirizzo:** Via Morra S. Giovanni, 119, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-l-uovo-e-la-faina-busca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14653264842355382413&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-l-uovo-e-la-faina-busca.it.html

### 23. Bed & Breakfast Cascina dell' Eco Busca
- **id:** `272856d6-2a80-4972-aef2-687297006814`
- **source:** onboarding
- **slug:** `bed-breakfast-cascina-dell-eco-busca-busca`
- **città:** Busca
- **indirizzo:** Via Ceresa, 88/E, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-cascina-dell-eco-busca-busca
- **sito:** https://cascinadelleco.com/
- **Google Maps:** https://maps.google.com/?cid=2880674641878597250&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-cascina-dell-eco-busca-busca.it.html

### 24. Ca' d'Giorgetto Resort
- **id:** `b18e5efa-7e2a-461d-969d-8e8ff4730142`
- **source:** onboarding
- **slug:** `ca-d-giorgetto-resort-busca`
- **città:** Busca
- **indirizzo:** Via Colonia, 32, 12022 Madonna del Campanile di Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-d-giorgetto-resort-busca
- **sito:** http://www.giorgetto.eu/
- **Google Maps:** https://maps.google.com/?cid=9226121624444506578&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-d-giorgetto-resort-busca.it.html

### 25. Casa del Bosco Busca
- **id:** `6e666f86-ca46-48af-a047-a8cedf1bbb61`
- **source:** onboarding
- **slug:** `casa-del-bosco-busca-busca`
- **città:** Busca
- **indirizzo:** Via Cuneo, 125, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-bosco-busca-busca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=3207928191750782138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-bosco-busca-busca.it.html

### 26. Hotel Ceretto
- **id:** `76721946-2e91-478e-b17e-946ac5ac364f`
- **source:** onboarding
- **slug:** `hotel-ceretto-busca`
- **città:** Busca
- **indirizzo:** Str. del Ceretto, 2, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ceretto-busca
- **sito:** http://www.hotelceretto.it/
- **Google Maps:** https://maps.google.com/?cid=8855991998982187588&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ceretto-busca.it.html

### 27. Il Giramondo
- **id:** `cdf5443f-07c1-4b4f-abfd-6ac2a8aae9c4`
- **source:** onboarding
- **slug:** `il-giramondo-busca`
- **città:** Busca
- **indirizzo:** Via Demaria, 5 Fraz. Castelletto, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-giramondo-busca
- **sito:** http://il-giramondo-guest-house.com.es/
- **Google Maps:** https://maps.google.com/?cid=5457591196254139016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-giramondo-busca.it.html

### 28. L Ramassin
- **id:** `73604ba2-0a58-4136-8c71-5dc14d695b1c`
- **source:** onboarding
- **slug:** `l-ramassin-busca`
- **città:** Busca
- **indirizzo:** Str. S. Martino, 86, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-ramassin-busca
- **sito:** http://www.ramassin.it/
- **Google Maps:** https://maps.google.com/?cid=11574964756892428794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-ramassin-busca.it.html

### 29. Ristorante Hotel Porta Santa Maria
- **id:** `d047809d-3845-464d-9be5-e8b418494c68`
- **source:** onboarding
- **slug:** `ristorante-hotel-porta-santa-maria-busca`
- **città:** Busca
- **indirizzo:** Via Roberto d'Azeglio, 37, 12022 Busca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-hotel-porta-santa-maria-busca
- **sito:** http://www.portasantamaria.it/
- **Google Maps:** https://maps.google.com/?cid=689545447996679877&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-hotel-porta-santa-maria-busca.it.html

### 30. Hotel Ristorante Scià on Martin
- **id:** `edd4f611-4ea7-4fba-aa79-c06044fe67e6`
- **source:** onboarding
- **slug:** `hotel-ristorante-scia-on-martin-buscate`
- **città:** Buscate
- **indirizzo:** V.le 2 Giugno, 1, 20010 Buscate MI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-scia-on-martin-buscate
- **sito:** http://www.sciaonmartin.it/
- **Google Maps:** https://maps.google.com/?cid=1476315172375545433&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-scia-on-martin-buscate.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

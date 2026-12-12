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

## Batch 441 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Hôtel Vaubecour
- **id:** `97f3c60a-0cca-4cc8-a3c0-3034017f02d9`
- **source:** onboarding
- **slug:** `hotel-vaubecour-lyon`
- **città:** Lyon
- **indirizzo:** 28 Rue Vaubecour 2é étage, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-vaubecour-lyon
- **sito:** http://www.hotelvaubecour-lyon.com/
- **Google Maps:** https://maps.google.com/?cid=4331481314193988489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-vaubecour-lyon.it.html

### 2. Hotel Victoria
- **id:** `b5d0f1d0-2cf7-46a9-b1e9-ba68cfd9b8ca`
- **source:** onboarding
- **slug:** `hotel-victoria-lyon`
- **città:** Lyon
- **indirizzo:** 3 Rue Delandine, 69002 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-lyon
- **sito:** http://www.hotelvictorialyon.com/
- **Google Maps:** https://maps.google.com/?cid=2558773913928769392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-lyon.it.html

### 3. MEININGER Hotel Lyon Centre Berthelot
- **id:** `2da58a33-9ea4-4b99-9fd6-037e3f510a3c`
- **source:** onboarding
- **slug:** `meininger-hotel-lyon-centre-berthelot-lyon`
- **città:** Lyon
- **indirizzo:** 7 Rue Professeur Zimmermann, 69007 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/meininger-hotel-lyon-centre-berthelot-lyon
- **sito:** https://www.meininger-hotels.com/en/hotels/lyon/hotel-lyon-centre-berthelot/?utm_source=gmb&utm_medium=referral&utm_campaign=LYO-RZ&utm_content=website
- **Google Maps:** https://maps.google.com/?cid=9318201825391648305&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/meininger-hotel-lyon-centre-berthelot-lyon.it.html

### 4. OKKO Hotels Lyon Centre
- **id:** `ce65e0e8-aa88-499b-8fa1-48bd76b4c379`
- **source:** onboarding
- **slug:** `okko-hotels-lyon-centre-lyon`
- **città:** Lyon
- **indirizzo:** 14 Bis Quai du Général Sarrail, 69006 Lyon
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/okko-hotels-lyon-centre-lyon
- **sito:** https://www.okkohotels.com/fr/page/lyon/okko-hotels-lyon-centre-hotel-4-etoiles.24897.html
- **Google Maps:** https://maps.google.com/?cid=7418797547066575230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/okko-hotels-lyon-centre-lyon.it.html

### 5. Albergo Maccagno
- **id:** `8644d162-cfc7-4bf0-b98c-e3a536cf9e86`
- **source:** onboarding
- **slug:** `albergo-maccagno-maccagno-con-pino-e-veddasca`
- **città:** Maccagno con Pino e Veddasca
- **indirizzo:** Piazza Vittorio Veneto, 1/3, 21061 Maccagno con Pino e Veddasca VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-maccagno-maccagno-con-pino-e-veddasca
- **sito:** https://prolocomaccagno.it/albergo-maccagno/
- **Google Maps:** https://maps.google.com/?cid=2948367766248916003&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-maccagno-maccagno-con-pino-e-veddasca.it.html

### 6. Albergo Paradiso
- **id:** `00c90983-2185-4ccb-b460-4107ce65801b`
- **source:** onboarding
- **slug:** `albergo-paradiso-maccagno-con-pino-e-veddasca`
- **città:** Maccagno con Pino e Veddasca
- **indirizzo:** Via Giuseppe Verdi, 5A, 21061 Maccagno con Pino e Veddasca VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-paradiso-maccagno-con-pino-e-veddasca
- **sito:** http://www.albergoparadisomaccagno.it/
- **Google Maps:** https://maps.google.com/?cid=10760870463034435137&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-paradiso-maccagno-con-pino-e-veddasca.it.html

### 7. Hotel Torre Imperiale
- **id:** `cb063ca7-68e1-4f60-8632-e0fccd5f59a5`
- **source:** onboarding
- **slug:** `hotel-torre-imperiale-maccagno-con-pino-e-veddasca`
- **città:** Maccagno con Pino e Veddasca
- **indirizzo:** Piazza Roma, 1, 21061 Maccagno con Pino e Veddasca VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-torre-imperiale-maccagno-con-pino-e-veddasca
- **sito:** http://www.hoteltorreimperiale.com/
- **Google Maps:** https://maps.google.com/?cid=11141259707710823554&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-torre-imperiale-maccagno-con-pino-e-veddasca.it.html

### 8. BED AND BREAKFAST ACANTO
- **id:** `39abb101-09c1-4502-b38a-cbeb3bdc893f`
- **source:** onboarding
- **slug:** `bed-and-breakfast-acanto-capriati-a-volturno`
- **città:** Macchia d'Isernia
- **indirizzo:** via nazionale, Via nazionale, 86070 Macchia d'Isernia IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-acanto-capriati-a-volturno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=8843768915030693491&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-acanto-capriati-a-volturno.it.html

### 9. Agriturismo Occhito
- **id:** `e056f23b-dd66-4a8d-b233-3dba831d00a4`
- **source:** onboarding
- **slug:** `agriturismo-occhito-carlantino`
- **città:** Macchia Valfortore
- **indirizzo:** Cda Fosso Giuriachi, 86040 Macchia Valfortore CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-occhito-carlantino
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17683137449041264146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-occhito-carlantino.it.html

### 10. B&B da Manuela
- **id:** `28017ad6-d513-4d9a-93e4-d6b1c27cf79b`
- **source:** onboarding
- **slug:** `b-b-da-manuela-macchiagodena`
- **città:** Macchiagodena
- **indirizzo:** Contrada Santo Janni, 72, 86096 Macchiagodena IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-da-manuela-macchiagodena
- **sito:** https://instagram.com/bbdamanuela?utm_source=qr&igshid=MzNlNGNkZWQ4Mg%3D%3D
- **Google Maps:** https://maps.google.com/?cid=16271764400470615951&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-da-manuela-macchiagodena.it.html

### 11. Bed & Breakfast L'Antica Dimora
- **id:** `929ad8ff-1e17-4d9f-a388-819bf72dd16c`
- **source:** onboarding
- **slug:** `bed-breakfast-l-antica-dimora-bojano`
- **città:** Macchiagodena
- **indirizzo:** Via Francesco Jovine, 2, 86096 Macchiagodena IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-l-antica-dimora-bojano
- **sito:** http://www.anticadimoramolise.com/
- **Google Maps:** https://maps.google.com/?cid=237730871856309278&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-l-antica-dimora-bojano.it.html

### 12. Arcadia Hotel Macerata
- **id:** `f4376b31-d442-439d-a71d-06c701f2c48e`
- **source:** onboarding
- **slug:** `arcadia-hotel-macerata-macerata`
- **città:** Macerata
- **indirizzo:** Via Padre Matteo Ricci, 134, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/arcadia-hotel-macerata-macerata
- **sito:** http://www.arcadiahotelmacerata.it/
- **Google Maps:** https://maps.google.com/?cid=15954979670438983251&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/arcadia-hotel-macerata-macerata.it.html

### 13. Best Western Hotel I Colli Macerata
- **id:** `25d7cf77-ab36-4bd9-b976-a67637478409`
- **source:** onboarding
- **slug:** `best-western-hotel-i-colli-macerata-macerata`
- **città:** Macerata
- **indirizzo:** Via Roma, 151, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/best-western-hotel-i-colli-macerata-macerata
- **sito:** http://www.hotelicolli.com/
- **Google Maps:** https://maps.google.com/?cid=9720383285473977841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/best-western-hotel-i-colli-macerata-macerata.it.html

### 14. Domus San Giuliano
- **id:** `98d1d94f-b19c-42f3-a528-1a47a5c5c57a`
- **source:** onboarding
- **slug:** `domus-san-giuliano-macerata`
- **città:** Macerata
- **indirizzo:** Via Cincinelli, 4, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/domus-san-giuliano-macerata
- **sito:** http://www.domusmacerata.it/
- **Google Maps:** https://maps.google.com/?cid=17156851719851919208&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/domus-san-giuliano-macerata.it.html

### 15. Hotel Lauri
- **id:** `2c43cf45-8e99-489c-9a61-d978b5fc301e`
- **source:** onboarding
- **slug:** `hotel-lauri-macerata`
- **città:** Macerata
- **indirizzo:** Via Tommaso Lauri, 6, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lauri-macerata
- **sito:** https://www.hotellauri.it/
- **Google Maps:** https://maps.google.com/?cid=11958939488675665266&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lauri-macerata.it.html

### 16. Le Case Ristorante e Resort
- **id:** `dec7f2dc-05b7-4049-a325-aa479a4681f9`
- **source:** onboarding
- **slug:** `le-case-ristorante-e-resort-macerata`
- **città:** Macerata
- **indirizzo:** Contrada Mozzavinci, 16/17, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-case-ristorante-e-resort-macerata
- **sito:** http://www.ristorantelecase.it/
- **Google Maps:** https://maps.google.com/?cid=6420277191931179389&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-case-ristorante-e-resort-macerata.it.html

### 17. Recina Hotel
- **id:** `8e397f91-6ac7-4304-8796-8011933a7042`
- **source:** onboarding
- **slug:** `recina-hotel-macerata`
- **città:** Macerata
- **indirizzo:** Via Alcide De Gasperi, 62100 Macerata MC
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/recina-hotel-macerata
- **sito:** https://www.recinahotel.it/
- **Google Maps:** https://maps.google.com/?cid=13051876344024320368&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/recina-hotel-macerata.it.html

### 18. L'Aranceto B&B
- **id:** `f505ed3f-c909-43c5-8791-920dc91c16cc`
- **source:** onboarding
- **slug:** `l-aranceto-b-b-caivano`
- **città:** Macerata Campania
- **indirizzo:** Via Giacomo Bove, 6, 81047 Macerata Campania CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/l-aranceto-b-b-caivano
- **sito:** https://beb.it/larancetocaturano
- **Google Maps:** https://maps.google.com/?cid=6096529075951984294&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/l-aranceto-b-b-caivano.it.html

### 19. Tufaro B&B
- **id:** `db9192f5-319a-4b88-9ec7-dfa35ebd8943`
- **source:** onboarding
- **slug:** `tufaro-b-b-macerata-campania`
- **città:** Macerata Campania
- **indirizzo:** Via S. Lorenzo, 3, 81047 Macerata Campania CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tufaro-b-b-macerata-campania
- **sito:** http://tufarobnb.com.es/
- **Google Maps:** https://maps.google.com/?cid=18015025699297532471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tufaro-b-b-macerata-campania.it.html

### 20. Borgo Storico Cisterna Agriturismo
- **id:** `c4882694-71b2-46f5-bcac-65bd4fd5d3b2`
- **source:** onboarding
- **slug:** `borgo-storico-cisterna-agriturismo-macerata-feltria`
- **città:** Macerata Feltria
- **indirizzo:** Santa Lucia Cisterna, 12, 61023 Macerata Feltria PU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgo-storico-cisterna-agriturismo-macerata-feltria
- **sito:** http://www.borgocisterna.it/
- **Google Maps:** https://maps.google.com/?cid=195514832892119783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgo-storico-cisterna-agriturismo-macerata-feltria.it.html

### 21. B&B La Casa Antica
- **id:** `27724bf6-3390-428d-9c76-52ac737320f2`
- **source:** onboarding
- **slug:** `b-b-la-casa-antica-macomer`
- **città:** Macomer
- **indirizzo:** Corso Umberto I, 142, 08015 Macomer NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-antica-macomer
- **sito:** https://www.instagram.com/la_casa_antica_bb?igsh=MWk2NHl1aDd4djl1MA==
- **Google Maps:** https://maps.google.com/?cid=18219523600596870260&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-antica-macomer.it.html

### 22. Casa Castori
- **id:** `11449323-fc26-4fd1-9d6d-9f4b7c0f8877`
- **source:** onboarding
- **slug:** `casa-castori-macomer`
- **città:** Macomer
- **indirizzo:** Via Eleonora D'Arborea, 16, 08015 Macomer NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-castori-macomer
- **sito:** https://francescastraveltips.com/casa-castori-italy
- **Google Maps:** https://maps.google.com/?cid=4216884237681353469&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-castori-macomer.it.html

### 23. Hotel Ristorante Marghine di Mura Luigi & C. S.N.C.
- **id:** `a6719516-d352-49df-936b-070e8e2fffc0`
- **source:** onboarding
- **slug:** `hotel-ristorante-marghine-di-mura-luigi-c-s-n-c-macomer`
- **città:** Macomer
- **indirizzo:** Via Vittorio Emanuele II, 3, 08015 Macomer NU
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-marghine-di-mura-luigi-c-s-n-c-macomer
- **sito:** http://www.hotelmarghine.it/
- **Google Maps:** https://maps.google.com/?cid=11667420104279039310&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-marghine-di-mura-luigi-c-s-n-c-macomer.it.html

### 24. Cà Virasoleh
- **id:** `09be216d-9bd1-4572-98a5-20b0d068517e`
- **source:** onboarding
- **slug:** `ca-virasoleh-macra`
- **città:** Macra
- **indirizzo:** Borgata Bedale, 18, 12020 Macra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-virasoleh-macra
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16548036918910070295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-virasoleh-macra.it.html

### 25. Locanda Del Silenzio S.a.s.
- **id:** `93e2c43e-4aeb-4ca1-b309-19822056d12b`
- **source:** onboarding
- **slug:** `locanda-del-silenzio-s-a-s-macra`
- **città:** Macra
- **indirizzo:** Localita Camoglieres, 33, 12020 Macra CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-del-silenzio-s-a-s-macra
- **sito:** http://www.locandadelsilenzio.com/
- **Google Maps:** https://maps.google.com/?cid=7878046185782625000&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-del-silenzio-s-a-s-macra.it.html

### 26. Albergo Cristallo
- **id:** `760ba913-6429-41b9-b70d-3274cc0ea178`
- **source:** onboarding
- **slug:** `albergo-cristallo-macugnaga`
- **città:** Macugnaga
- **indirizzo:** Centro Abitato Pecetto, 22, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-cristallo-macugnaga
- **sito:** http://www.hotelcristallomacugnaga.it/
- **Google Maps:** https://maps.google.com/?cid=7442290073974114983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-cristallo-macugnaga.it.html

### 27. Casa Alpina De Filippi
- **id:** `940e0be9-f699-4496-bc18-d22271e0d6f2`
- **source:** onboarding
- **slug:** `casa-alpina-de-filippi-macugnaga`
- **città:** Macugnaga
- **indirizzo:** Piazza Pecetto, 73, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alpina-de-filippi-macugnaga
- **sito:** http://www.hoteldefilippi.com/
- **Google Maps:** https://maps.google.com/?cid=11764565658390672817&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alpina-de-filippi-macugnaga.it.html

### 28. Casa Alpina Don Guanella
- **id:** `4aa74199-099b-4ff9-9328-37bb49e84c0c`
- **source:** onboarding
- **slug:** `casa-alpina-don-guanella-carcoforo`
- **città:** Macugnaga
- **indirizzo:** Via Horlovono, 16, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-alpina-don-guanella-carcoforo
- **sito:** http://www.casalpina-macugnaga.com/
- **Google Maps:** https://maps.google.com/?cid=1066622263321938105&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-alpina-don-guanella-carcoforo.it.html

### 29. Dream Hotel
- **id:** `aeb5d57c-e96d-4b4b-a41a-67acab89a51f`
- **source:** onboarding
- **slug:** `dream-hotel-macugnaga`
- **città:** Macugnaga
- **indirizzo:** Via Monte Rosa, 41, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dream-hotel-macugnaga
- **sito:** http://www.dreamhotelalp.it/
- **Google Maps:** https://maps.google.com/?cid=7772413378846215755&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dream-hotel-macugnaga.it.html

### 30. Hotel Dufour
- **id:** `c9a66553-8b51-46dc-a88a-c0350b11aa4b`
- **source:** onboarding
- **slug:** `hotel-dufour-macugnaga`
- **città:** Macugnaga
- **indirizzo:** Piazza Municipio, 100, 28876 Macugnaga VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dufour-macugnaga
- **sito:** http://www.hoteldufour.com/
- **Google Maps:** https://maps.google.com/?cid=11259949571096710615&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dufour-macugnaga.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

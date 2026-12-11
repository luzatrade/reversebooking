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

## Batch 631 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Agriturismo Arkadia
- **id:** `627d5d6f-3519-4a87-aa88-527e3bdbd6d8`
- **source:** onboarding
- **slug:** `agriturismo-arkadia-vasto`
- **città:** Vasto
- **indirizzo:** Contrada Torre Sinello, 44, 66054 Vasto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-arkadia-vasto
- **sito:** http://www.agriturismoarkadia.com/
- **Google Maps:** https://maps.google.com/?cid=6957796585285121465&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-arkadia-vasto.it.html

### 2. Agriturismo Il Tratturo
- **id:** `1ff4aa7f-d96b-4d9e-aff4-32f9d85b23f2`
- **source:** onboarding
- **slug:** `agriturismo-il-tratturo-vasto`
- **città:** Vasto
- **indirizzo:** Via Vilignina 1, 50, 66054 Vasto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-il-tratturo-vasto
- **sito:** http://www.agriturismoiltratturo.com/
- **Google Maps:** https://maps.google.com/?cid=12554121516310544829&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-il-tratturo-vasto.it.html

### 3. B&B BellaVista
- **id:** `e4bc4565-0366-48f2-b25c-2ceebf6ff098`
- **source:** onboarding
- **slug:** `b-b-bellavista-vasto`
- **città:** Vasto
- **indirizzo:** Via Lota, 19/F, 66054 Vasto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bellavista-vasto
- **sito:** http://www.bellavistavasto.it/
- **Google Maps:** https://maps.google.com/?cid=679476924872572332&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bellavista-vasto.it.html

### 4. B&B Paradiso
- **id:** `6260bb25-8146-43d9-ab2e-6610479b27a0`
- **source:** onboarding
- **slug:** `b-b-paradiso-vasto`
- **città:** Vasto
- **indirizzo:** Via Rigolizia, 14, 66054 Vasto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-paradiso-vasto
- **sito:** http://www.bebparadiso.it/
- **Google Maps:** https://maps.google.com/?cid=1727570759679618135&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-paradiso-vasto.it.html

### 5. Hotel Rio
- **id:** `62318035-10b0-4670-8dba-e27a18e582bb`
- **source:** onboarding
- **slug:** `hotel-rio-vasto`
- **città:** Vasto
- **indirizzo:** Via Scirocco, 5, 66054 Vasto CH
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-rio-vasto
- **sito:** http://www.hotelriovasto.it/
- **Google Maps:** https://maps.google.com/?cid=9162613272543794311&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-rio-vasto.it.html

### 6. B&B Il Negramaro
- **id:** `c4c46c42-2604-4137-9370-221b2893e83a`
- **source:** onboarding
- **slug:** `b-b-il-negramaro-veglie`
- **città:** Veglie
- **indirizzo:** Via Guglielmo Pepe, 73010 Veglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-negramaro-veglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16077776567931935298&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-negramaro-veglie.it.html

### 7. CASA PARADISO
- **id:** `7f0c03cb-a196-4f60-ba3b-6437acc8f29a`
- **source:** onboarding
- **slug:** `casa-paradiso-veglie`
- **città:** Veglie
- **indirizzo:** Via del Convento, 89, 73010 Veglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-paradiso-veglie
- **sito:** https://nuovo-bb-paradiso.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=10884159099041750371&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-paradiso-veglie.it.html

### 8. Porta Noa Rooms
- **id:** `4d8aff6c-17b1-4091-93e4-8ff08f107de4`
- **source:** onboarding
- **slug:** `porta-noa-rooms-veglie`
- **città:** Veglie
- **indirizzo:** Via S. Biagio, 73010 Veglie LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/porta-noa-rooms-veglie
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6620176009472651048&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/porta-noa-rooms-veglie.it.html

### 9. Ristorante Albergo Bella Vista
- **id:** `0953a96a-e69d-4d13-8557-3e9c62b7349c`
- **source:** onboarding
- **slug:** `ristorante-albergo-bella-vista-veleso`
- **città:** Veleso
- **indirizzo:** Via Adeletto Zerboni, 6, 22020 Veleso CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ristorante-albergo-bella-vista-veleso
- **sito:** http://www.bellavistacomo.com/
- **Google Maps:** https://maps.google.com/?cid=12925464873383494675&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ristorante-albergo-bella-vista-veleso.it.html

### 10. Agriturismo Armando Iacchelli
- **id:** `4570bb72-12c5-4cec-807f-abdfbf55fdd8`
- **source:** onboarding
- **slug:** `agriturismo-armando-iacchelli-velletri`
- **città:** Velletri
- **indirizzo:** Via delle Noci, 15, 00049 Velletri RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-armando-iacchelli-velletri
- **sito:** http://www.agriturismoiacchelliarmando.it/
- **Google Maps:** https://maps.google.com/?cid=5118162740143956747&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-armando-iacchelli-velletri.it.html

### 11. Giorgio e Flora Ristorante e Locanda
- **id:** `a60cfcbc-7842-4881-9651-8fbb438859f3`
- **source:** onboarding
- **slug:** `giorgio-e-flora-ristorante-e-locanda-velo-d-astico`
- **città:** Velo d'Astico
- **indirizzo:** Via Baldono, 1, 36010 Velo d'Astico VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giorgio-e-flora-ristorante-e-locanda-velo-d-astico
- **sito:** https://giorgioeflora.it/
- **Google Maps:** https://maps.google.com/?cid=17450002001469370083&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giorgio-e-flora-ristorante-e-locanda-velo-d-astico.it.html

### 12. Albergo Martini
- **id:** `8bffd673-f61d-4a4d-a66d-367c230241eb`
- **source:** onboarding
- **slug:** `albergo-martini-velo-d-astico`
- **città:** Velo D'astico
- **indirizzo:** Via A. Fogazzaro, 19, 36010 Velo D'astico VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-martini-velo-d-astico
- **sito:** https://guestcheckin.eu/albergo-martini-arsiero
- **Google Maps:** https://maps.google.com/?cid=12855437759354179256&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-martini-velo-d-astico.it.html

### 13. COUNTRY HOUSE MALGA ZEBARI
- **id:** `cd693849-2a35-41da-b824-86e5beb2a68f`
- **source:** onboarding
- **slug:** `country-house-malga-zebari-velo-veronese`
- **città:** Velo Veronese
- **indirizzo:** Contrada Zebari, 1, 37030 Velo Veronese VR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/country-house-malga-zebari-velo-veronese
- **sito:** http://malgazebari.it/
- **Google Maps:** https://maps.google.com/?cid=8155677211455226892&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/country-house-malga-zebari-velo-veronese.it.html

### 14. B&B
- **id:** `7fcde596-c53c-4f3b-aea9-fba49e17d912`
- **source:** onboarding
- **slug:** `b-b-capriati-a-volturno`
- **città:** Venafro
- **indirizzo:** Via Niccolò Machiavelli, 18, 86079 Venafro IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-capriati-a-volturno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13701098463789026040&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-capriati-a-volturno.it.html

### 15. Palazzo Licinio
- **id:** `d52a321b-342b-493e-bf8e-0078e8af325b`
- **source:** onboarding
- **slug:** `palazzo-licinio-acquafondata`
- **città:** Venafro
- **indirizzo:** Via Antonio de Bellis, 3, 86079 Venafro IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-licinio-acquafondata
- **sito:** http://www.palazzolicinio.it/
- **Google Maps:** https://maps.google.com/?cid=13390311841783513501&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-licinio-acquafondata.it.html

### 16. Venafro Palace Hotel
- **id:** `6d8fa712-be50-4ab9-a130-d137e5838bb9`
- **source:** onboarding
- **slug:** `venafro-palace-hotel-capriati-a-volturno`
- **città:** Venafro
- **indirizzo:** SS 85 Venafrana, 86079 Venafro IS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/venafro-palace-hotel-capriati-a-volturno
- **sito:** http://www.venafropalacehotel.it/
- **Google Maps:** https://maps.google.com/?cid=8074551552933049367&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/venafro-palace-hotel-capriati-a-volturno.it.html

### 17. Casa Del Caval Bianco - Affittacamere
- **id:** `b79ca137-8a50-4b46-bc2e-c81e035f4f02`
- **source:** onboarding
- **slug:** `casa-del-caval-bianco-affittacamere-venaria-reale`
- **città:** Venaria Reale
- **indirizzo:** Via Andrea Mensa, 26, 10078 Venaria Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-caval-bianco-affittacamere-venaria-reale
- **sito:** http://airbnb.com/h/casadelcavalbianco
- **Google Maps:** https://maps.google.com/?cid=3731730975543643198&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-caval-bianco-affittacamere-venaria-reale.it.html

### 18. Hotel Galant
- **id:** `a2bbf7e9-a4f0-4382-9931-c830de512b66`
- **source:** onboarding
- **slug:** `hotel-galant-venaria-reale`
- **città:** Venaria Reale
- **indirizzo:** Corso Giuseppe Garibaldi, 155, 10078 Venaria Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-galant-venaria-reale
- **sito:** http://www.hotelgalant.it/
- **Google Maps:** https://maps.google.com/?cid=12558880932948941177&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-galant-venaria-reale.it.html

### 19. Hotel Stazione Reale
- **id:** `f1d74925-f869-4ecc-bc68-b5fc61c6e53f`
- **source:** onboarding
- **slug:** `hotel-stazione-reale-venaria-reale`
- **città:** Venaria Reale
- **indirizzo:** Viale Roma, 20, 10078 Venaria Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-stazione-reale-venaria-reale
- **sito:** http://www.hotelstazionereale.it/
- **Google Maps:** https://maps.google.com/?cid=14630738237233551423&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-stazione-reale-venaria-reale.it.html

### 20. La Finestra sulla Reggia
- **id:** `12551bbb-34eb-4ce8-a0ad-19184daf7214`
- **source:** onboarding
- **slug:** `la-finestra-sulla-reggia-venaria-reale`
- **città:** Venaria Reale
- **indirizzo:** Via Andrea Mensa, Piazza della Repubblica, 37/G, 10078 Venaria Reale TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-finestra-sulla-reggia-venaria-reale
- **sito:** https://lafinestrasullareggialocanda.it/
- **Google Maps:** https://maps.google.com/?cid=8390253431400079722&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-finestra-sulla-reggia-venaria-reale.it.html

### 21. agriturismo le lasarde
- **id:** `b9f9a86a-f573-444b-9b28-d47f25d4acd7`
- **source:** onboarding
- **slug:** `agriturismo-le-lasarde-venasca`
- **città:** Venasca
- **indirizzo:** Cajot San Bernardo, 1, 12020 Venasca CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-lasarde-venasca
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17621963492209770751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-lasarde-venasca.it.html

### 22. Agriturismo Al pra di Muriet
- **id:** `be5b85db-8b3f-43bc-963b-ba1cda5dd1c8`
- **source:** onboarding
- **slug:** `agriturismo-al-pra-di-muriet-venaus`
- **città:** Venaus
- **indirizzo:** Fraz.Berno, 5, 10050 Venaus TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-pra-di-muriet-venaus
- **sito:** https://alpradimuriet.it/
- **Google Maps:** https://maps.google.com/?cid=17189390787764904459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-pra-di-muriet-venaus.it.html

### 23. B&B Terra di confine
- **id:** `1c2a3d73-05e4-4555-b177-e3d43f7a9c0b`
- **source:** onboarding
- **slug:** `b-b-terra-di-confine-venaus`
- **città:** Venaus
- **indirizzo:** Via Roma, 89, 10050 Venaus TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-terra-di-confine-venaus
- **sito:** https://bb-terra-di-confine.mipiacelitalia.top/
- **Google Maps:** https://maps.google.com/?cid=13872123068381527805&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-terra-di-confine-venaus.it.html

### 24. Agriturismo La Crosa
- **id:** `d0182b3a-5b7c-4a1f-bb98-8870fd82f58b`
- **source:** onboarding
- **slug:** `agriturismo-la-crosa-vendone`
- **città:** Vendone
- **indirizzo:** Frazione crosa, 10, 17030 Vendone SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-crosa-vendone
- **sito:** http://www.lacrosa.it/
- **Google Maps:** https://maps.google.com/?cid=14278697050683724060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-crosa-vendone.it.html

### 25. Bed & Breakfast BENVENUTO
- **id:** `a3952ef2-1009-4db6-a54b-74f93e87dd7f`
- **source:** onboarding
- **slug:** `bed-breakfast-benvenuto-binago`
- **città:** Venegono Superiore
- **indirizzo:** Via Giacomo Matteotti, 21, 21040 Venegono Superiore VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-benvenuto-binago
- **sito:** https://beb.it/benvenuto/it/
- **Google Maps:** https://maps.google.com/?cid=539466277838934872&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-benvenuto-binago.it.html

### 26. Maryhouse
- **id:** `7e332876-8855-42c4-bc1d-7216e5df09b3`
- **source:** onboarding
- **slug:** `maryhouse-albiolo`
- **città:** Venegono Superiore
- **indirizzo:** Via Monte Nero, 11, 21040 Venegono Superiore VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maryhouse-albiolo
- **sito:** http://maryhouse-venegonosuperiore.com.es/
- **Google Maps:** https://maps.google.com/?cid=11216691050698411212&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maryhouse-albiolo.it.html

### 27. Abbazia de luxe
- **id:** `841e1d59-fe77-4592-aca1-5330c2bef729`
- **source:** onboarding
- **slug:** `abbazia-de-luxe-venezia`
- **città:** Venezia
- **indirizzo:** Calle Priuli dei Cavaletti, 61, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/abbazia-de-luxe-venezia
- **sito:** http://www.abbaziadeluxe.com/it/
- **Google Maps:** https://maps.google.com/?cid=12712400692552194382&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/abbazia-de-luxe-venezia.it.html

### 28. Agriturismo da Merlo
- **id:** `68d72221-b0fc-4743-8dcd-69d4ee7e93a2`
- **source:** onboarding
- **slug:** `agriturismo-da-merlo-arcade`
- **città:** Venezia
- **indirizzo:** Via Parmenide, 7, 30174 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-da-merlo-arcade
- **sito:** https://www.agriturismodamerlo.it/
- **Google Maps:** https://maps.google.com/?cid=17548265897978864352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-da-merlo-arcade.it.html

### 29. Ai Mori d’Oriente Hotel
- **id:** `1e8ad704-3267-4b04-ad59-c67ea03fd412`
- **source:** onboarding
- **slug:** `ai-mori-d-oriente-hotel-venezia`
- **città:** Venezia
- **indirizzo:** Fondamenta de la Sensa, 3319, 30121 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-mori-d-oriente-hotel-venezia
- **sito:** https://www.morihotel.com/
- **Google Maps:** https://maps.google.com/?cid=6206449190498120822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-mori-d-oriente-hotel-venezia.it.html

### 30. AL Ponte Antico
- **id:** `e9aba94b-7711-49ce-b622-08c0e5d0d57d`
- **source:** onboarding
- **slug:** `al-ponte-antico-venezia`
- **città:** Venezia
- **indirizzo:** Calle dell'aseo, 5768, 30125 Venezia VE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-ponte-antico-venezia
- **sito:** http://www.alponteantico.com/
- **Google Maps:** https://maps.google.com/?cid=1476862756667503338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-ponte-antico-venezia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

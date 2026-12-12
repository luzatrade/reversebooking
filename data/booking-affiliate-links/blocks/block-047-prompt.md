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

## Batch 047 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. La casetta degli Etruschi
- **id:** `8defb699-385e-4c85-88dd-a62a4933a187`
- **source:** onboarding
- **slug:** `la-casetta-degli-etruschi-allumiere`
- **città:** Allumiere
- **indirizzo:** Via Bandita dei Buoi, 5, 00051 Allumiere RM
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casetta-degli-etruschi-allumiere
- **sito:** https://cittait.cyou/casetta-degli-etruschi-q59msw
- **Google Maps:** https://maps.google.com/?cid=12179014263849453859&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casetta-degli-etruschi-allumiere.it.html

### 2. Albergo Ristorante Dal Furlan
- **id:** `d4f36154-fc3e-4f76-a45c-e770820d9772`
- **source:** onboarding
- **slug:** `albergo-ristorante-dal-furlan-alluvioni-piovera`
- **città:** Alluvioni Piovera
- **indirizzo:** Piazza Cesare Battisti, 16, 15122 San Giuliano AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-dal-furlan-alluvioni-piovera
- **sito:** http://www.hoteldalfurlanalessandria.com/
- **Google Maps:** https://maps.google.com/?cid=9587423047283317171&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-dal-furlan-alluvioni-piovera.it.html

### 3. B&B La Cortevecchia
- **id:** `d7d4e415-0dc9-424e-8b8e-67a301a348ab`
- **source:** onboarding
- **slug:** `b-b-la-cortevecchia-alluvioni-piovera`
- **città:** Alluvioni Piovera
- **indirizzo:** via Giovanni Poggio, 2, 15122 Lobbi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-cortevecchia-alluvioni-piovera
- **sito:** http://www.lacortevecchiabandb.it/
- **Google Maps:** https://maps.google.com/?cid=12824642041479044765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-cortevecchia-alluvioni-piovera.it.html

### 4. B&B Le Piote
- **id:** `c0310eb4-e630-407e-9d86-c7b31e327390`
- **source:** onboarding
- **slug:** `b-b-le-piote-alluvioni-piovera`
- **città:** Alluvioni Piovera
- **indirizzo:** SCENDERE IN V. VALMIGLIARO, Via Valmigliaro, 8R, 15122 Valle San Bartolomeo AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-piote-alluvioni-piovera
- **sito:** http://lepiote.it/
- **Google Maps:** https://maps.google.com/?cid=16338388073385526146&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-piote-alluvioni-piovera.it.html

### 5. Cascina dei Gelsi
- **id:** `dee51222-3037-4aa8-a28b-dc0e14492d5a`
- **source:** onboarding
- **slug:** `cascina-dei-gelsi-alluvioni-piovera`
- **città:** Alluvioni Piovera
- **indirizzo:** Via Cerchetta, 12, 15045 Gerbidi AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-dei-gelsi-alluvioni-piovera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16487608263191574936&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-dei-gelsi-alluvioni-piovera.it.html

### 6. Marinella G.H.
- **id:** `93991889-bd3e-4576-8d62-9c7b6b1d9bd3`
- **source:** onboarding
- **slug:** `marinella-g-h-alluvioni-piovera`
- **città:** Alluvioni Piovera
- **indirizzo:** Via Cavour, 103, 27056 Cornale PV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marinella-g-h-alluvioni-piovera
- **sito:** https://www.marinellagh.it/
- **Google Maps:** https://maps.google.com/?cid=12710388053020973751&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marinella-g-h-alluvioni-piovera.it.html

### 7. Almà Domos
- **id:** `66419410-03f4-4765-ba03-cea67171a383`
- **source:** onboarding
- **slug:** `alma-domos-alm`
- **città:** Almè
- **indirizzo:** Via Capricorno, 36, 09069 Torre Delle Stelle (Maracalagonis) CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alma-domos-alm
- **sito:** https://beb.it/alma
- **Google Maps:** https://maps.google.com/?cid=2021686170160035808&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alma-domos-alm.it.html

### 8. Almare' B&b
- **id:** `f9b7c6a1-fa5d-4710-bd61-1b24f8d66dc7`
- **source:** onboarding
- **slug:** `almare-b-b-alm`
- **città:** Almè
- **indirizzo:** V.Lago di Bracciano, 36, 72012 Torre Santa Sabina BR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/almare-b-b-alm
- **sito:** http://www.almarebb.it/
- **Google Maps:** https://maps.google.com/?cid=15691696326970750353&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/almare-b-b-alm.it.html

### 9. AlpenDom Relax
- **id:** `64573abe-8759-47ae-bfdb-cb54a8e299fe`
- **source:** onboarding
- **slug:** `alpendom-relax-alm`
- **città:** Almè
- **indirizzo:** Via Vandullo, 85, 24013 Oltre il Colle BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alpendom-relax-alm
- **sito:** http://airbnb.com/h/alpen-dom-stanze-in-montagna
- **Google Maps:** https://maps.google.com/?cid=17065238159648994152&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alpendom-relax-alm.it.html

### 10. B&B Atelier della Montagna
- **id:** `d89b3b80-2bef-44da-afa7-f30b28400a8a`
- **source:** onboarding
- **slug:** `b-b-atelier-della-montagna-alm`
- **città:** Almè
- **indirizzo:** Via Bertulli, 64, 24013 Zambla Alta BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-atelier-della-montagna-alm
- **sito:** https://www.atelierdellamontagna.it/
- **Google Maps:** https://maps.google.com/?cid=13093649765771350894&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-atelier-della-montagna-alm.it.html

### 11. Bed & Breakfast Aia Grande Puglia / Apulien
- **id:** `7a6662b5-d334-473f-a520-cc1a5ad33e43`
- **source:** onboarding
- **slug:** `bed-breakfast-aia-grande-puglia-apulien-alm`
- **città:** Almè
- **indirizzo:** Via Uggiano, 73020 Uggiano la Chiesa LE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-aia-grande-puglia-apulien-alm
- **sito:** http://www.aiagrande.it/
- **Google Maps:** https://maps.google.com/?cid=9936437496244457364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-aia-grande-puglia-apulien-alm.it.html

### 12. Agriturismo Al Robale
- **id:** `bc177969-7c35-4bf8-9cb3-fdc0f34240c2`
- **source:** onboarding
- **slug:** `agriturismo-al-robale-almenno-san-bartolomeo`
- **città:** Almenno San Bartolomeo
- **indirizzo:** Via Cabinetti, 2, 24030 Almenno San Bartolomeo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-al-robale-almenno-san-bartolomeo
- **sito:** https://agriturismo-al-robale.albergo.top/
- **Google Maps:** https://maps.google.com/?cid=2253546651156710186&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-al-robale-almenno-san-bartolomeo.it.html

### 13. Casa di Giuly BnB Guest House
- **id:** `6f481fba-e126-427d-a39a-e6e5328ce6f0`
- **source:** onboarding
- **slug:** `casa-di-giuly-bnb-guest-house-almenno-san-bartolomeo`
- **città:** Almenno San Bartolomeo
- **indirizzo:** Via Sigismondi, 40B, 24018 Villa d'Almè BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-giuly-bnb-guest-house-almenno-san-bartolomeo
- **sito:** https://www.tripadvisor.it/Hotel_Review-g1509126-d4472600-Reviews-Casa_Giuly-Villa_d_Alme_Province_of_Bergamo_Lombardy.html
- **Google Maps:** https://maps.google.com/?cid=2582321522967001471&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-giuly-bnb-guest-house-almenno-san-bartolomeo.it.html

### 14. Hotel Camoretti
- **id:** `b0ceab0a-940f-48d1-96c6-11ca85874435`
- **source:** onboarding
- **slug:** `hotel-camoretti-almenno-san-bartolomeo`
- **città:** Almenno San Bartolomeo
- **indirizzo:** Via Camoretti, 2-2/A, 24030 Almenno San Bartolomeo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-camoretti-almenno-san-bartolomeo
- **sito:** http://www.camoretti.it/
- **Google Maps:** https://maps.google.com/?cid=14444094533906461187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-camoretti-almenno-san-bartolomeo.it.html

### 15. Hotel Ventolosa VaL Brembana
- **id:** `03079ebb-14b6-4c45-9fff-cb22ec315223`
- **source:** onboarding
- **slug:** `hotel-ventolosa-val-brembana-almenno-san-bartolomeo`
- **città:** Almenno San Bartolomeo
- **indirizzo:** Via Ventolosa, 23, 24018 Villa d'Almè BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ventolosa-val-brembana-almenno-san-bartolomeo
- **sito:** http://www.hotelventolosa.com/
- **Google Maps:** https://maps.google.com/?cid=9895285603457608908&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ventolosa-val-brembana-almenno-san-bartolomeo.it.html

### 16. Il Posto delle Rose
- **id:** `ee6177d9-24c1-4898-9db3-f775ca967528`
- **source:** onboarding
- **slug:** `il-posto-delle-rose-almenno-san-bartolomeo`
- **città:** Almenno San Bartolomeo
- **indirizzo:** Via Masconzano, 2, 24031 Masconzano BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-posto-delle-rose-almenno-san-bartolomeo
- **sito:** http://www.ilpostodellerose.it/
- **Google Maps:** https://maps.google.com/?cid=18388525861544539602&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-posto-delle-rose-almenno-san-bartolomeo.it.html

### 17. Aldeia Bianca
- **id:** `10a2009e-57b8-4efe-a4c9-1c72efb6781a`
- **source:** onboarding
- **slug:** `aldeia-bianca-almenno-san-salvatore`
- **città:** Almenno San Salvatore
- **indirizzo:** Via Regina Teodolinda, 2, 24031 Almenno San Salvatore BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/aldeia-bianca-almenno-san-salvatore
- **sito:** https://www.aldeiabianca.it/
- **Google Maps:** https://maps.google.com/?cid=5770626568182926478&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/aldeia-bianca-almenno-san-salvatore.it.html

### 18. BnB La Casa di Anna
- **id:** `3f650430-eb5a-4c09-82a6-c4803fb15e6c`
- **source:** onboarding
- **slug:** `bnb-la-casa-di-anna-almenno-san-salvatore`
- **città:** Almenno San Salvatore
- **indirizzo:** Via Fogazzaro, 9, 24018 Villa d'Almè BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bnb-la-casa-di-anna-almenno-san-salvatore
- **sito:** http://www.bnblacasadianna.com/
- **Google Maps:** https://maps.google.com/?cid=2594344078506273822&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bnb-la-casa-di-anna-almenno-san-salvatore.it.html

### 19. Due Lune B&B
- **id:** `bd0a5e88-65ca-4134-87a8-9f007b26d57a`
- **source:** onboarding
- **slug:** `due-lune-b-b-almenno-san-bartolomeo`
- **città:** Almenno San Salvatore
- **indirizzo:** Via S. Giorgio, 11, 24031 Almenno San Salvatore BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/due-lune-b-b-almenno-san-bartolomeo
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13803951320543682304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/due-lune-b-b-almenno-san-bartolomeo.it.html

### 20. Hotel 5 Vie
- **id:** `fe8d3013-f0d7-4744-b571-cf318cb2fd55`
- **source:** onboarding
- **slug:** `hotel-5-vie-almenno-san-bartolomeo`
- **città:** Almenno San Salvatore
- **indirizzo:** Via Garibaldi, 14, 24031 Almenno San Salvatore BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-5-vie-almenno-san-bartolomeo
- **sito:** http://www.hotel5vie.it/
- **Google Maps:** https://maps.google.com/?cid=13303026331389890392&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-5-vie-almenno-san-bartolomeo.it.html

### 21. B&B 503 di Alessio e Orsola
- **id:** `9a5d37e9-8a60-490d-a2ee-6bef2d147865`
- **source:** onboarding
- **slug:** `b-b-503-di-alessio-e-orsola-almese`
- **città:** Almese
- **indirizzo:** Via Roma, 20, 10050 Chiusa di San Michele TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-503-di-alessio-e-orsola-almese
- **sito:** http://di-alessio-e-orsola.org.es/
- **Google Maps:** https://maps.google.com/?cid=13726593764548369148&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-503-di-alessio-e-orsola-almese.it.html

### 22. La Rosseria B&B
- **id:** `47053da7-a722-48e9-8f41-ed8c5c644726`
- **source:** onboarding
- **slug:** `la-rosseria-b-b-almese`
- **città:** Almese
- **indirizzo:** Via Umberto I, 79, 10057 Sant'Ambrogio di Torino TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosseria-b-b-almese
- **sito:** https://www.booking.com/hotel/it/la-rosseria-b-amp-b.it.html?aid=304142&label=gen173bo-1FCAEoggI46AdIFFgDaHGIAQGYARS4ARjIAQzYAQHoAQH4AQOIAgGYAgKoAgS4Apbhg7IGwAIB0gIkNDQ3ZDM5YWYtNDY2NS00NjZhLWI4NzMtYjI3NGI5YmVmM2Nm2AIF4AIB&sid=66441e4191fa704c4da4f600196cce37&all_sr_blocks=1205471101_392763347_3_1_0;checkin=2024-06-07;checkout=2024-06-08;dest_id=-128534;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=3;highlighted_blocks=1205471101_392763347_3_1_0;hpos=3;matching_block_id=1205471101_392763347_3_1_0;no_rooms=1;req_adults=2;req_children=0;room1=A,A;sb_price_type=total;sr_order=popularity;sr_pri_blocks=1205471101_392763347_3_1_0__8000;srepoch=1715532129;srpvid=72197514a64b0128;type=total;ucfs=1&
- **Google Maps:** https://maps.google.com/?cid=4779099492210424655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosseria-b-b-almese.it.html

### 23. Agriturismo Ca' D'oro
- **id:** `be9a95ac-8911-4935-b717-0d447f69f48e`
- **source:** onboarding
- **slug:** `agriturismo-ca-d-oro-alonte`
- **città:** Alonte
- **indirizzo:** Via Ingegnere Guido Salvagnini, 60, 36040 Monticello di Fara VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-ca-d-oro-alonte
- **sito:** http://www.agriturismocadoro.it/
- **Google Maps:** https://maps.google.com/?cid=11120186298740936586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-ca-d-oro-alonte.it.html

### 24. La Barchessa di Villa Pisani
- **id:** `5156c4ad-8043-4377-af5a-68c06b7676a7`
- **source:** onboarding
- **slug:** `la-barchessa-di-villa-pisani-alonte`
- **città:** Alonte
- **indirizzo:** di Lonigo, Via Risaie, 1/3, 36045 Bagnolo VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-barchessa-di-villa-pisani-alonte
- **sito:** http://www.labarchessadivillapisani.it/
- **Google Maps:** https://maps.google.com/?cid=3667001221141394023&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-barchessa-di-villa-pisani-alonte.it.html

### 25. La Pria Wine Resort
- **id:** `9b796d86-2d77-4aea-9c23-64b103365643`
- **source:** onboarding
- **slug:** `la-pria-wine-resort-alonte`
- **città:** Alonte
- **indirizzo:** Villa Trevisan, Via Roma, 43, 36045 Alonte VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-pria-wine-resort-alonte
- **sito:** https://www.lapria.it/it/wine-resort
- **Google Maps:** https://maps.google.com/?cid=3092262757276964253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-pria-wine-resort-alonte.it.html

### 26. Albergo Alla Spiaggia
- **id:** `9741dd75-57be-4d45-87d4-a2b3d209f820`
- **source:** onboarding
- **slug:** `albergo-alla-spiaggia-alpago`
- **città:** Alpago
- **indirizzo:** Viale Al Lago, 5, 32016 Alpago BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-alla-spiaggia-alpago
- **sito:** http://www.albergoallaspiaggia.com/
- **Google Maps:** https://maps.google.com/?cid=5824360461769636425&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-alla-spiaggia-alpago.it.html

### 27. Albergo Bortoluzzi
- **id:** `6fb38dbf-3502-44d9-8a87-662383d50830`
- **source:** onboarding
- **slug:** `albergo-bortoluzzi-alpago`
- **città:** Alpago
- **indirizzo:** Via Giacomo Matteotti, 1, 32016 Farra D'Alpago BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-bortoluzzi-alpago
- **sito:** http://www.albergobortoluzzi.it/
- **Google Maps:** https://maps.google.com/?cid=5662799074035693134&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-bortoluzzi-alpago.it.html

### 28. Albergo Casa Sperti
- **id:** `83f17615-23c8-445f-bb6e-e0e1258884b2`
- **source:** onboarding
- **slug:** `albergo-casa-sperti-alpago`
- **città:** Alpago
- **indirizzo:** Frazione, Via dei Spert, 1, 32016 Farra d´Alpago, BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-casa-sperti-alpago
- **sito:** https://albergocasasperti.it/
- **Google Maps:** https://maps.google.com/?cid=18054743001884271691&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-casa-sperti-alpago.it.html

### 29. Albergo Ristorante Cima I Pra'
- **id:** `7bf71ebb-b84c-4fc3-8ff2-317754aad1d2`
- **source:** onboarding
- **slug:** `albergo-ristorante-cima-i-pra-alpago`
- **città:** Alpago
- **indirizzo:** Via Cima I Prà, 48, 32014 Ponte nellʼAlpi BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-cima-i-pra-alpago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=1617475342924661303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-cima-i-pra-alpago.it.html

### 30. Alla Posta Guest House Locazione Turistica
- **id:** `24e65978-4415-442c-a7c5-73e69970339a`
- **source:** onboarding
- **slug:** `alla-posta-guest-house-locazione-turistica-alpago`
- **città:** Alpago
- **indirizzo:** Via S. Antonio, 9, 32016 Garna BL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-posta-guest-house-locazione-turistica-alpago
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9728033774060015016&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-posta-guest-house-locazione-turistica-alpago.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

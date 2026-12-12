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

## Batch 646 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Relax
- **id:** `b7cf9d6e-609f-4dee-bd05-b20d49310f36`
- **source:** onboarding
- **slug:** `b-b-relax-vicenza`
- **città:** Vicenza
- **indirizzo:** Via Battaglione Vestone, 5a, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-relax-vicenza
- **sito:** http://www.beb-relax.it/
- **Google Maps:** https://maps.google.com/?cid=15641475964400423223&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-relax-vicenza.it.html

### 2. Bob And Jenny's B&B
- **id:** `50de7c2d-2490-4a9e-aa4b-3a1ee44b6caf`
- **source:** onboarding
- **slug:** `bob-and-jenny-s-b-b-vicenza`
- **città:** Vicenza
- **indirizzo:** Borgo Berga, 140, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bob-and-jenny-s-b-b-vicenza
- **sito:** http://www.bed-breakfast-italy.com/
- **Google Maps:** https://maps.google.com/?cid=3465392512345394685&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bob-and-jenny-s-b-b-vicenza.it.html

### 3. CityHotel Cristina Vicenza
- **id:** `7aca6568-6cba-4adf-a8b4-76808b066af6`
- **source:** onboarding
- **slug:** `cityhotel-cristina-vicenza-vicenza`
- **città:** Vicenza
- **indirizzo:** Corso SS. Felice e Fortunato, 32, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cityhotel-cristina-vicenza-vicenza
- **sito:** http://www.hotelcristinavicenza.it/
- **Google Maps:** https://maps.google.com/?cid=10220877079083338770&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cityhotel-cristina-vicenza-vicenza.it.html

### 4. Hotel Campo Marzio
- **id:** `58f3aac0-f139-45e2-8bdc-ab01411f5c14`
- **source:** onboarding
- **slug:** `hotel-campo-marzio-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale Roma, 21, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-campo-marzio-vicenza
- **sito:** http://www.hotelcampomarzio.com/
- **Google Maps:** https://maps.google.com/?cid=11670327691761383564&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-campo-marzio-vicenza.it.html

### 5. Hotel Doge
- **id:** `d3251561-ea3e-451c-9016-cab550a46345`
- **source:** onboarding
- **slug:** `hotel-doge-vicenza`
- **città:** Vicenza
- **indirizzo:** Via A. Lamarmora, 20, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-doge-vicenza
- **sito:** http://www.hoteldoge-vi.it/
- **Google Maps:** https://maps.google.com/?cid=12906018633188557299&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-doge-vicenza.it.html

### 6. Hotel Giada Viale del Sole
- **id:** `b747bd4c-09d4-4fdc-9c15-533b2dcec491`
- **source:** onboarding
- **slug:** `hotel-giada-viale-del-sole-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale del Sole, 142, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-giada-viale-del-sole-vicenza
- **sito:** https://giadavialedelsole.com/
- **Google Maps:** https://maps.google.com/?cid=12604952428011871977&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-giada-viale-del-sole-vicenza.it.html

### 7. Hotel la Terrazza
- **id:** `ffa1cfad-6612-4988-84f0-b794e859729f`
- **source:** onboarding
- **slug:** `hotel-la-terrazza-vicenza`
- **città:** Vicenza
- **indirizzo:** Via Alessandro Rossi, 86, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-terrazza-vicenza
- **sito:** http://www.laterrazzahotelvicenza.com/
- **Google Maps:** https://maps.google.com/?cid=1993599042245752734&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-terrazza-vicenza.it.html

### 8. Hotel Palazzo Scamozzi
- **id:** `f1648595-f242-4e15-844b-862195298539`
- **source:** onboarding
- **slug:** `hotel-palazzo-scamozzi-vicenza`
- **città:** Vicenza
- **indirizzo:** Corso Andrea Palladio, 40, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-scamozzi-vicenza
- **sito:** http://www.palazzoscamozzi.com/
- **Google Maps:** https://maps.google.com/?cid=10305770424614666760&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-scamozzi-vicenza.it.html

### 9. Hotel Palazzo Victoria
- **id:** `5cabd532-da49-4a90-ae08-cd70fb96d470`
- **source:** onboarding
- **slug:** `hotel-palazzo-victoria-vicenza`
- **città:** Vicenza
- **indirizzo:** Corso Palladio, 12, 36100 Vicenza (VI), Italia
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-palazzo-victoria-vicenza
- **sito:** https://www.palazzovictoriavicenza.it
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=Hotel%20Palazzo%20Victoria%2045.54821%2011.545801
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-palazzo-victoria-vicenza.it.html

### 10. HOTEL VERDI VICENZA
- **id:** `1896ecdd-8b0f-41f7-8306-355c4fca968b`
- **source:** onboarding
- **slug:** `hotel-verdi-vicenza-vicenza`
- **città:** Vicenza
- **indirizzo:** Via Lanza, 8, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-verdi-vicenza-vicenza
- **sito:** http://www.hotelverdivicenza.it/
- **Google Maps:** https://maps.google.com/?cid=3185465186569922655&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-verdi-vicenza-vicenza.it.html

### 11. Hotel Victoria & Residence
- **id:** `1a39dbd4-c709-4ef1-9af3-cceb695d1e42`
- **source:** onboarding
- **slug:** `hotel-victoria-residence-vicenza`
- **città:** Vicenza
- **indirizzo:** Str. Padana verso Padova, 52, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-victoria-residence-vicenza
- **sito:** https://www.hotelvictoriavicenza.com/
- **Google Maps:** https://maps.google.com/?cid=12956645617701730280&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-victoria-residence-vicenza.it.html

### 12. Key Hotel Vicenza
- **id:** `d55a8f3c-f8eb-40e2-ab54-08eaa0b04c72`
- **source:** onboarding
- **slug:** `key-hotel-vicenza-vicenza`
- **città:** Vicenza
- **indirizzo:** V.le G. Trissino, 89, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/key-hotel-vicenza-vicenza
- **sito:** http://www.key-hotel.it/
- **Google Maps:** https://maps.google.com/?cid=9422452072675861169&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/key-hotel-vicenza-vicenza.it.html

### 13. Ostello Olimpico Vicenza
- **id:** `d0e72b49-f288-49b1-84a2-68a84023f25f`
- **source:** onboarding
- **slug:** `ostello-olimpico-vicenza-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale Antonio Giuriolo, 7/9, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ostello-olimpico-vicenza-vicenza
- **sito:** https://www.ostellovicenza.com/
- **Google Maps:** https://maps.google.com/?cid=10385371553897511784&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ostello-olimpico-vicenza-vicenza.it.html

### 14. Palace Hotel La Conchiglia d'Oro
- **id:** `189b56d5-8a86-4ac1-9a68-376f7d69ad36`
- **source:** onboarding
- **slug:** `palace-hotel-la-conchiglia-d-oro-vicenza`
- **città:** Vicenza
- **indirizzo:** Via Bassano, 7, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palace-hotel-la-conchiglia-d-oro-vicenza
- **sito:** http://www.palacehotelvicenza.it/
- **Google Maps:** https://maps.google.com/?cid=17072406161377372983&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palace-hotel-la-conchiglia-d-oro-vicenza.it.html

### 15. PALAZZO OTELLO 1847 WELLNESS & SPA
- **id:** `d489daab-691e-4d94-a26e-72a906029387`
- **source:** onboarding
- **slug:** `palazzo-otello-1847-wellness-spa-vicenza`
- **città:** Vicenza
- **indirizzo:** Corso Antonio Fogazzaro, 4, 43100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-otello-1847-wellness-spa-vicenza
- **sito:** http://www.palazzootello.it/
- **Google Maps:** https://maps.google.com/?cid=11302786618557820550&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-otello-1847-wellness-spa-vicenza.it.html

### 16. SHG Hotel De La Ville
- **id:** `9faa12ce-a72a-4095-a92e-02fdb2403491`
- **source:** onboarding
- **slug:** `shg-hotel-de-la-ville-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale Verona, 12, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/shg-hotel-de-la-ville-vicenza
- **sito:** https://www.hoteldelavillevicenza.com/?utm_source=GB&utm_medium=organic
- **Google Maps:** https://maps.google.com/?cid=14032041333801613005&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/shg-hotel-de-la-ville-vicenza.it.html

### 17. The Glam Boutique Hotel & Apt.
- **id:** `1c24d02a-0946-456d-bdbf-4a7b0ce8c509`
- **source:** onboarding
- **slug:** `the-glam-boutique-hotel-apt-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale Antonio Giuriolo, 10, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/the-glam-boutique-hotel-apt-vicenza
- **sito:** http://www.theglamhotel.it/
- **Google Maps:** https://maps.google.com/?cid=5122132605295043122&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/the-glam-boutique-hotel-apt-vicenza.it.html

### 18. Vicenza Tiepolo Hotel
- **id:** `c762fa47-df7d-4eda-b530-4cbb09463d43`
- **source:** onboarding
- **slug:** `vicenza-tiepolo-hotel-vicenza`
- **città:** Vicenza
- **indirizzo:** Viale S. Lazzaro, 110, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicenza-tiepolo-hotel-vicenza
- **sito:** http://www.vicenzatiepolohotel.it/
- **Google Maps:** https://maps.google.com/?cid=1351939153989378149&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicenza-tiepolo-hotel-vicenza.it.html

### 19. Viest Hotel
- **id:** `c0e916d0-2ded-49f9-a549-799e643f9940`
- **source:** onboarding
- **slug:** `viest-hotel-vicenza`
- **città:** Vicenza
- **indirizzo:** Via U. Scarpelli, 41, 36100 Vicenza VI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/viest-hotel-vicenza
- **sito:** http://www.viest.it/
- **Google Maps:** https://maps.google.com/?cid=13515016057067396710&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/viest-hotel-vicenza.it.html

### 20. B&B Donna Elena Vico del Gargano
- **id:** `ccacd1bb-a7be-488f-b36f-af53f7c52da2`
- **source:** onboarding
- **slug:** `b-b-donna-elena-vico-del-gargano-vico-del-gargano`
- **città:** Vico del Gargano
- **indirizzo:** V. Matassa, 15, 71018 Vico del Gargano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-donna-elena-vico-del-gargano-vico-del-gargano
- **sito:** http://www.donnaelena.it/
- **Google Maps:** https://maps.google.com/?cid=17287887118193652300&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-donna-elena-vico-del-gargano-vico-del-gargano.it.html

### 21. Garganomareborghi Vacanze
- **id:** `587fb197-330b-4fc1-a00a-2f5082b9fab5`
- **source:** onboarding
- **slug:** `garganomareborghi-vacanze-vico-del-gargano`
- **città:** Vico del Gargano
- **indirizzo:** Vico Saliero, 71018 Vico del Gargano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/garganomareborghi-vacanze-vico-del-gargano
- **sito:** http://garganomareborghi.wixsite.com/vico
- **Google Maps:** https://maps.google.com/?cid=15885504968272722928&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/garganomareborghi-vacanze-vico-del-gargano.it.html

### 22. Gárgara Bed and Breakfast
- **id:** `4658c430-30e8-4895-b489-16a738b9790f`
- **source:** onboarding
- **slug:** `gargara-bed-and-breakfast-vico-del-gargano`
- **città:** Vico del Gargano
- **indirizzo:** Via Coppamendole, 47, 71018 Vico del Gargano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gargara-bed-and-breakfast-vico-del-gargano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=11036868282706383482&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gargara-bed-and-breakfast-vico-del-gargano.it.html

### 23. Holiday B&B Vico Del Gargano
- **id:** `a5257e88-838d-4f8b-b2f2-2345d5c55f56`
- **source:** onboarding
- **slug:** `holiday-b-b-vico-del-gargano-vico-del-gargano`
- **città:** Vico del Gargano
- **indirizzo:** Via Michele Monaco, 4, 71018 Vico del Gargano FG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/holiday-b-b-vico-del-gargano-vico-del-gargano
- **sito:** http://www.holidaybb.net/
- **Google Maps:** https://maps.google.com/?cid=7244647439677147786&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/holiday-b-b-vico-del-gargano-vico-del-gargano.it.html

### 24. CASA REGINA MONTIS REGALIS
- **id:** `4c76c4ea-247b-4fa9-97d7-f0ca015c8c7d`
- **source:** onboarding
- **slug:** `casa-regina-montis-regalis-vicoforte`
- **città:** Vicoforte
- **indirizzo:** Piazza Carlo Emanuele, 4, 12080 Vicoforte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-regina-montis-regalis-vicoforte
- **sito:** http://www.casareginamontisregalis.com/
- **Google Maps:** https://maps.google.com/?cid=5631518289982509106&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-regina-montis-regalis-vicoforte.it.html

### 25. Duchessa Margherita Chateau & Hotel
- **id:** `deb1ac6c-67f2-42fd-a676-69814920f303`
- **source:** onboarding
- **slug:** `duchessa-margherita-chateau-hotel-vicoforte`
- **città:** Vicoforte
- **indirizzo:** Via S. Rocco, 29, 12080 Vicoforte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/duchessa-margherita-chateau-hotel-vicoforte
- **sito:** http://duchessamargherita.it/
- **Google Maps:** https://maps.google.com/?cid=2998855293672671505&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/duchessa-margherita-chateau-hotel-vicoforte.it.html

### 26. Villa Valentina B&B
- **id:** `0b5aa93c-1345-4f0b-b858-44d99c728a83`
- **source:** onboarding
- **slug:** `villa-valentina-b-b-vicoforte`
- **città:** Vicoforte
- **indirizzo:** Via delle Cappelle, 32, 12080 Vicoforte CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-valentina-b-b-vicoforte
- **sito:** http://www.bbvillavalentina.it/
- **Google Maps:** https://maps.google.com/?cid=13079642306385723230&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-valentina-b-b-vicoforte.it.html

### 27. Residence Campagnole
- **id:** `d1938c15-6a84-4bed-bd2a-4f244657183e`
- **source:** onboarding
- **slug:** `residence-campagnole-albano-vercellese`
- **città:** Vicolungo
- **indirizzo:** Cascina Cascinoni, 6, 28060 Vicolungo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-campagnole-albano-vercellese
- **sito:** http://www.campagnole.com/
- **Google Maps:** https://maps.google.com/?cid=4298527310158396625&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-campagnole-albano-vercellese.it.html

### 28. VICOLUNGO Glamour Lodge & Spa
- **id:** `8f704a29-3ed4-4c2e-a403-c82826a255f3`
- **source:** onboarding
- **slug:** `vicolungo-glamour-lodge-spa-arborio`
- **città:** Vicolungo
- **indirizzo:** Via Case Sparse, 1, 28060 Vicolungo NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vicolungo-glamour-lodge-spa-arborio
- **sito:** https://vicolungolodge.ondaland.it/
- **Google Maps:** https://maps.google.com/?cid=4686541957451554489&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vicolungo-glamour-lodge-spa-arborio.it.html

### 29. B&B Arivellini
- **id:** `8ce45e17-c563-4728-8207-d062e80a2bd4`
- **source:** onboarding
- **slug:** `b-b-arivellini-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Via Loris Baroni, 2, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-arivellini-vicopisano
- **sito:** https://www.arivellinivicopisano.it/
- **Google Maps:** https://maps.google.com/?cid=3259724813832385874&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-arivellini-vicopisano.it.html

### 30. B&B Stella Vicopisano
- **id:** `d93726b5-3919-4ba5-b700-b0ae4cc7a66d`
- **source:** onboarding
- **slug:** `b-b-stella-vicopisano-vicopisano`
- **città:** Vicopisano
- **indirizzo:** Via Provinciale Le Per Fornacette, 6, 56010 Vicopisano PI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-stella-vicopisano-vicopisano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=621093965738581358&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-stella-vicopisano-vicopisano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

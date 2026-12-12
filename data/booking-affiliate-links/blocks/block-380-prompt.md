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

## Batch 380 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Villa Sirena Ricevimenti
- **id:** `e38e7650-e5c9-43ad-95d4-2df6dec5970b`
- **source:** onboarding
- **slug:** `villa-sirena-ricevimenti-durazzano`
- **città:** Durazzano
- **indirizzo:** Viale S.Alfonso, 30, 82015 Durazzano BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-sirena-ricevimenti-durazzano
- **sito:** https://villasirenaricevimenti.it/
- **Google Maps:** https://maps.google.com/?cid=8000031121564247835&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-sirena-ricevimenti-durazzano.it.html

### 2. Tenuta Barone
- **id:** `dc00adde-4fcd-4f66-becd-8f30a9630083`
- **source:** onboarding
- **slug:** `tenuta-barone-cantalupo-nel-sannio`
- **città:** Duronia
- **indirizzo:** JFPF+QFQ, 86020 Duronia CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-barone-cantalupo-nel-sannio
- **sito:** https://tenutabarone.net/
- **Google Maps:** https://maps.google.com/?cid=6238257268888851744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-barone-cantalupo-nel-sannio.it.html

### 3. Albergo Meuble' Aurora
- **id:** `05aa9eee-e902-484d-bea9-4f83c1271a08`
- **source:** onboarding
- **slug:** `albergo-meuble-aurora-edolo`
- **città:** Edolo
- **indirizzo:** Via Monte Colmo, 8, 25048 Edolo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-meuble-aurora-edolo
- **sito:** https://albergomeubleaurora.it/
- **Google Maps:** https://maps.google.com/?cid=14737233971960689164&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-meuble-aurora-edolo.it.html

### 4. Mansio Airport Hotel & Residence
- **id:** `85672ba3-93c6-43cb-bcab-814de822aab5`
- **source:** onboarding
- **slug:** `mansio-airport-hotel-residence-elmas`
- **città:** Elmas
- **indirizzo:** Via Salvio Argiolas, 3, 09067 Elmas CA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/mansio-airport-hotel-residence-elmas
- **sito:** http://www.mansiohotel.com/
- **Google Maps:** https://maps.google.com/?cid=8713094837562371669&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/mansio-airport-hotel-residence-elmas.it.html

### 5. La Caso d'Elva - La tàula de m'aura
- **id:** `1a42f72c-e052-4799-b592-6120f0182e77`
- **source:** onboarding
- **slug:** `la-caso-d-elva-la-taula-de-m-aura-elva`
- **città:** Elva
- **indirizzo:** Borgata Isaia, 12020 Elva CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-caso-d-elva-la-taula-de-m-aura-elva
- **sito:** https://lacasodielva.com/
- **Google Maps:** https://maps.google.com/?cid=12683981871013378159&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-caso-d-elva-la-taula-de-m-aura-elva.it.html

### 6. La Locanda di Elva
- **id:** `59465be4-7015-4269-9cc8-bd8ee215de73`
- **source:** onboarding
- **slug:** `la-locanda-di-elva-elva`
- **città:** Elva
- **indirizzo:** Borgata Serre, Capoluogo, 6, 12020 Elva CN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-locanda-di-elva-elva
- **sito:** http://www.lalocandadielva.it/
- **Google Maps:** https://maps.google.com/?cid=13103490450180584945&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-locanda-di-elva-elva.it.html

### 7. Affittacamere La Terrazza
- **id:** `22b85465-baa5-48ad-b194-a51fee4b9052`
- **source:** onboarding
- **slug:** `affittacamere-la-terrazza-empoli`
- **città:** Empoli
- **indirizzo:** Via Domenico Bartoloni, 55, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-la-terrazza-empoli
- **sito:** https://www.affittacamerelaterrazza.it/
- **Google Maps:** https://maps.google.com/?cid=6332332278186541800&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-la-terrazza-empoli.it.html

### 8. Bed and Breakfast Borgo San Giusto
- **id:** `28b9fb80-3ad8-416a-a519-2a48a58cd854`
- **source:** onboarding
- **slug:** `bed-and-breakfast-borgo-san-giusto-empoli`
- **città:** Empoli
- **indirizzo:** Via Salaiola, 151, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-borgo-san-giusto-empoli
- **sito:** https://www.borgosangiusto.it/
- **Google Maps:** https://maps.google.com/?cid=8607155385693267400&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-borgo-san-giusto-empoli.it.html

### 9. Empoli Rooms
- **id:** `4f0b3867-04a0-4ade-8847-e3f508dcf1f7`
- **source:** onboarding
- **slug:** `empoli-rooms-empoli`
- **città:** Empoli
- **indirizzo:** Via dei Cappuccini, 38, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/empoli-rooms-empoli
- **sito:** https://www.empolirooms.it/
- **Google Maps:** https://maps.google.com/?cid=8743481677113010904&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/empoli-rooms-empoli.it.html

### 10. Hall Suites
- **id:** `f88a89a5-236f-4242-8d31-0835dad74969`
- **source:** onboarding
- **slug:** `hall-suites-empoli`
- **città:** Empoli
- **indirizzo:** Via Giuseppe del Papa, 76, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hall-suites-empoli
- **sito:** https://myhall.kross.travel/
- **Google Maps:** https://maps.google.com/?cid=14993829863539312586&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hall-suites-empoli.it.html

### 11. Hotel Il Sole
- **id:** `5cd200dc-c132-410f-8948-dc6ed9b78219`
- **source:** onboarding
- **slug:** `hotel-il-sole-empoli`
- **città:** Empoli
- **indirizzo:** P.za don Giovanni Minzoni, 18, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-sole-empoli
- **sito:** http://www.hotelilsole.eu/
- **Google Maps:** https://maps.google.com/?cid=9020221719373395952&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-sole-empoli.it.html

### 12. Hotel Ristorante Molo 73
- **id:** `495ac3e1-8eb4-4825-a727-afeed4b37371`
- **source:** onboarding
- **slug:** `hotel-ristorante-molo-73-empoli`
- **città:** Empoli
- **indirizzo:** Via Tosco Romagnola Sud, 112, 50053 Empoli FI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-molo-73-empoli
- **sito:** http://www.molo73.it/
- **Google Maps:** https://maps.google.com/?cid=1835974365379808498&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-molo-73-empoli.it.html

### 13. Albergo Ristorante alla Pagoda
- **id:** `a5bcea3c-c27d-41ed-8309-020ea8f4e5d7`
- **source:** onboarding
- **slug:** `albergo-ristorante-alla-pagoda-enemonzo`
- **città:** Enemonzo
- **indirizzo:** Via Maiaso, 2, 33020 Enemonzo UD
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ristorante-alla-pagoda-enemonzo
- **sito:** https://www.unpostoatavola.it/ALLA_PAGODA/index.html
- **Google Maps:** https://maps.google.com/?cid=9369262829752478698&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ristorante-alla-pagoda-enemonzo.it.html

### 14. 384 Guesthouse
- **id:** `cf89ed51-5190-4c89-b555-345059da1a15`
- **source:** onboarding
- **slug:** `384-guesthouse-enna`
- **città:** Enna
- **indirizzo:** Via Roma, 384, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/384-guesthouse-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9217767239576187964&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/384-guesthouse-enna.it.html

### 15. Agriturismo Borgo Furma
- **id:** `c8d9a672-811b-40d6-aa94-35779f43291d`
- **source:** onboarding
- **slug:** `agriturismo-borgo-furma-enna`
- **città:** Enna
- **indirizzo:** SS117bis, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-borgo-furma-enna
- **sito:** http://www.borgofurma.it/
- **Google Maps:** https://maps.google.com/?cid=7312604349844595143&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-borgo-furma-enna.it.html

### 16. Al Vicolo Apartments
- **id:** `8e66f806-fabf-4d65-8279-0b35d0bbc11b`
- **source:** onboarding
- **slug:** `al-vicolo-apartments-enna`
- **città:** Enna
- **indirizzo:** Vicolo Scavi, 2, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/al-vicolo-apartments-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7946284135649231885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/al-vicolo-apartments-enna.it.html

### 17. Antica Dimora Historic Building
- **id:** `e67ff42c-a67a-420a-a2a2-ea291da3c406`
- **source:** onboarding
- **slug:** `antica-dimora-historic-building-enna`
- **città:** Enna
- **indirizzo:** Via Sant'Agrippina, 12, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-historic-building-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=360561217764938668&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-historic-building-enna.it.html

### 18. B&B A Casa dei Nonni
- **id:** `7fc5f7f1-4e44-47e9-9206-96151e3e14cd`
- **source:** onboarding
- **slug:** `b-b-a-casa-dei-nonni-alimena`
- **città:** Enna
- **indirizzo:** Via Sant'Agata, 127, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-dei-nonni-alimena
- **sito:** http://www.bbacasadeinonni.com/
- **Google Maps:** https://maps.google.com/?cid=9934596002617421187&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-dei-nonni-alimena.it.html

### 19. B&B Centro Sicilia Enna Centro
- **id:** `3f0e5312-7bc5-48f9-ae0d-efab142fa11a`
- **source:** onboarding
- **slug:** `b-b-centro-sicilia-enna-centro-enna`
- **città:** Enna
- **indirizzo:** Via Ree Pentite, 6, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-centro-sicilia-enna-centro-enna
- **sito:** http://www.enna-accommodation.it/
- **Google Maps:** https://maps.google.com/?cid=10691489968046604301&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-centro-sicilia-enna-centro-enna.it.html

### 20. B&B Del Centro
- **id:** `3e137b1e-ac9a-444b-b700-946c8adb3867`
- **source:** onboarding
- **slug:** `b-b-del-centro-enna`
- **città:** Enna
- **indirizzo:** Via Sant'Agata, 104, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-del-centro-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12462030135215231203&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-del-centro-enna.it.html

### 21. B&B Enna Inn Centro
- **id:** `520f0ced-9477-4723-9c3b-ace37a60de84`
- **source:** onboarding
- **slug:** `b-b-enna-inn-centro-enna`
- **città:** Enna
- **indirizzo:** Via Sant'Agata, 49, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-enna-inn-centro-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17209473068441480302&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-enna-inn-centro-enna.it.html

### 22. B&B La Casa di Pinocchio
- **id:** `de6d6fad-0374-494f-886f-3a1f1d912b7b`
- **source:** onboarding
- **slug:** `b-b-la-casa-di-pinocchio-enna`
- **città:** Enna
- **indirizzo:** Via Candrilli, 55/57, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-casa-di-pinocchio-enna
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17851561370490375910&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-casa-di-pinocchio-enna.it.html

### 23. B&B Proserpina
- **id:** `5216b725-3779-4cf7-b961-4e864aa40779`
- **source:** onboarding
- **slug:** `b-b-proserpina-alimena`
- **città:** Enna
- **indirizzo:** Via Sant'Agata, 108, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-proserpina-alimena
- **sito:** http://www.bbenna.it/
- **Google Maps:** https://maps.google.com/?cid=4326067148525354654&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-proserpina-alimena.it.html

### 24. B&B Welc(h)ome
- **id:** `f551032f-9324-48c2-bba9-fb53c9c27791`
- **source:** onboarding
- **slug:** `b-b-welc-h-ome-enna`
- **città:** Enna
- **indirizzo:** Via, Largo Rosso, 18, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-welc-h-ome-enna
- **sito:** http://welchome.com.es/
- **Google Maps:** https://maps.google.com/?cid=4966277306091719909&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-welc-h-ome-enna.it.html

### 25. Camere D'Artista
- **id:** `a9da6993-7da7-4cb5-83ad-9534b652deeb`
- **source:** onboarding
- **slug:** `camere-d-artista-enna`
- **città:** Enna
- **indirizzo:** Via Roma, 264, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-d-artista-enna
- **sito:** https://www.booking.com/hotel/it/camere-d-artista.it.html?aid=397594&label=gog235jc-1FCAEoggI46AdIFFgDaHGIAQGYARS4ARjIAQzYAQHoAQH4AQKIAgGoAgS4AseBjZwGwAIB0gIkZjlmNWU0ZjUtNzVkZS00Mzg5LWJhMWMtMDRkMzY5Y2E2OGZh2AIF4AIB&sid=be000a81f12fe535647cbdebbabf38a1&dest_id=9219734;dest_type=hotel;dist=0;group_adults=2;group_children=0;hapos=1;hpos=1;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;srepoch=1669546199;srpvid=0ef54c2b4b2e0021;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=9939818326606136731&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-d-artista-enna.it.html

### 26. Casa del monte Locazione Turistica
- **id:** `e5d91f6b-254d-4932-820b-eaa439e4d435`
- **source:** onboarding
- **slug:** `casa-del-monte-locazione-turistica-alimena`
- **città:** Enna
- **indirizzo:** Via Silvio Pellico, 19, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-del-monte-locazione-turistica-alimena
- **sito:** https://www.booking.com/Share-MdbnW2b
- **Google Maps:** https://maps.google.com/?cid=14268937541109380765&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-del-monte-locazione-turistica-alimena.it.html

### 27. Dimora del Duomo
- **id:** `9abc70bf-d998-4242-a933-f17014b919d4`
- **source:** onboarding
- **slug:** `dimora-del-duomo-enna`
- **città:** Enna
- **indirizzo:** Piazza Duomo, 6, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-del-duomo-enna
- **sito:** https://pgdesignenna.it/
- **Google Maps:** https://maps.google.com/?cid=17707998990846033757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-del-duomo-enna.it.html

### 28. Dimora Storica suiteinncentro
- **id:** `c16ce922-f9dd-405f-a471-b01986b65018`
- **source:** onboarding
- **slug:** `dimora-storica-suiteinncentro-enna`
- **città:** Enna
- **indirizzo:** Via Roma, 316, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-storica-suiteinncentro-enna
- **sito:** http://suiteinncentro.it/
- **Google Maps:** https://maps.google.com/?cid=15496893608484650350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-storica-suiteinncentro-enna.it.html

### 29. Doctor House
- **id:** `8ef9215e-48a3-4b62-b472-3894b3cead6b`
- **source:** onboarding
- **slug:** `doctor-house-enna`
- **città:** Enna
- **indirizzo:** Via Roma, 353, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/doctor-house-enna
- **sito:** https://doctorhouseaccomodations.it/
- **Google Maps:** https://maps.google.com/?cid=3596624909188432794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/doctor-house-enna.it.html

### 30. Federico II Palace Hotel
- **id:** `6cace1ca-a1aa-47a9-9177-6045466ecd2d`
- **source:** onboarding
- **slug:** `federico-ii-palace-hotel-enna`
- **città:** Enna
- **indirizzo:** Str. Vicinale Salerno, 94100 Enna EN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/federico-ii-palace-hotel-enna
- **sito:** http://www.hotelfedericoenna.it
- **Google Maps:** https://maps.google.com/?cid=3899560368211554720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/federico-ii-palace-hotel-enna.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

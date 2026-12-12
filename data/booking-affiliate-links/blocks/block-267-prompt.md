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

## Batch 267 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Residence Taufers
- **id:** `4b9e1232-b3dd-40e5-9542-5b5bde3dad56`
- **source:** onboarding
- **slug:** `residence-taufers-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** Via Selva dei Molini, 1, 39032 Molini di Tures BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-taufers-campo-tures-sand-in-taufers
- **sito:** http://www.hotel-taufers.it/
- **Google Maps:** https://maps.google.com/?cid=10129864123450381438&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-taufers-campo-tures-sand-in-taufers.it.html

### 2. Residence Villa Calluna
- **id:** `2fd81daa-fb31-43fa-ab9d-48fcea3c6deb`
- **source:** onboarding
- **slug:** `residence-villa-calluna-campo-tures-sand-in-taufers`
- **città:** Campo Tures/Sand in Taufers
- **indirizzo:** via Dr. Daimer, Str. 23, 39032 Sand in Taufers, Autonome Provinz Bozen - Südtirol
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-villa-calluna-campo-tures-sand-in-taufers
- **sito:** http://www.villacalluna.com/
- **Google Maps:** https://maps.google.com/?cid=6101449858993871869&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-villa-calluna-campo-tures-sand-in-taufers.it.html

### 3. Antica Dimora La Terrazza
- **id:** `3218c07f-afb6-43df-958e-a40dbb6e9427`
- **source:** onboarding
- **slug:** `antica-dimora-la-terrazza-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Guglielmo Marconi, 133, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-dimora-la-terrazza-campobasso
- **sito:** http://www.anticadimoralaterrazza.it/
- **Google Maps:** https://maps.google.com/?cid=15579187722376136231&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-dimora-la-terrazza-campobasso.it.html

### 4. B&B A casa di Rosy
- **id:** `016f33cd-2c18-45c7-9efc-e3307950d5ca`
- **source:** onboarding
- **slug:** `b-b-a-casa-di-rosy-campobasso`
- **città:** Campobasso
- **indirizzo:** Viale XXIV Maggio, 157, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-a-casa-di-rosy-campobasso
- **sito:** https://dirosy.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=9352581816426468750&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-a-casa-di-rosy-campobasso.it.html

### 5. B&B Al Civico 49
- **id:** `5694036d-1aaa-463e-be31-e41f79e6773b`
- **source:** onboarding
- **slug:** `b-b-al-civico-49-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Salita S. Paolo, 49, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-al-civico-49-campobasso
- **sito:** https://stayspot.eu/al-civico-49-campobasso
- **Google Maps:** https://maps.google.com/?cid=13040936300794618642&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-al-civico-49-campobasso.it.html

### 6. B&B ArtStudio6 Dimora Artistica Campobasso
- **id:** `7e81302a-c135-4cfc-9a85-515a13915826`
- **source:** onboarding
- **slug:** `b-b-artstudio6-dimora-artistica-campobasso-campobasso`
- **città:** Campobasso
- **indirizzo:** Piazza Vittorio Emanuele II, 2, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-artstudio6-dimora-artistica-campobasso-campobasso
- **sito:** http://www.artstudio6.com/
- **Google Maps:** https://maps.google.com/?cid=6552458196770995194&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-artstudio6-dimora-artistica-campobasso-campobasso.it.html

### 7. B&B Campobasso 30E
- **id:** `b86aa167-c9f8-4108-a86d-a6e738c6c90f`
- **source:** onboarding
- **slug:** `b-b-campobasso-30e-campobasso`
- **città:** Campobasso
- **indirizzo:** Viale Duca d'Aosta, 30E, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-campobasso-30e-campobasso
- **sito:** http://campobasso30e.com.es/
- **Google Maps:** https://maps.google.com/?cid=6817039216406636712&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-campobasso-30e-campobasso.it.html

### 8. B&B Cherry House Bed&Breakfast
- **id:** `ed671a1d-3d6b-4001-911b-44a18e91c2c8`
- **source:** onboarding
- **slug:** `b-b-cherry-house-bed-breakfast-campobasso`
- **città:** Campobasso
- **indirizzo:** Via San Giovanni dei Gelsi, 102/A, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-cherry-house-bed-breakfast-campobasso
- **sito:** http://www.cherryhousecb.com/
- **Google Maps:** https://maps.google.com/?cid=17603211918784658879&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-cherry-house-bed-breakfast-campobasso.it.html

### 9. B&B Flora Rooms
- **id:** `83122980-52bb-47f8-8208-7c3158680432`
- **source:** onboarding
- **slug:** `b-b-flora-rooms-campobasso`
- **città:** Campobasso
- **indirizzo:** Corso Vittorio Emanuele II, 11, 86199 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-flora-rooms-campobasso
- **sito:** https://stayspot.eu/flora-rooms-campobasso
- **Google Maps:** https://maps.google.com/?cid=13881388097991045563&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-flora-rooms-campobasso.it.html

### 10. B&B Novantatrè
- **id:** `51fe665d-c0a1-4327-ad29-58f62b2aa1dc`
- **source:** onboarding
- **slug:** `b-b-novantatre-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Giuseppe Garibaldi, 93, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-novantatre-campobasso
- **sito:** http://www.novantatre.net/
- **Google Maps:** https://maps.google.com/?cid=13361113553085297201&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-novantatre-campobasso.it.html

### 11. B&B Pensieri d'autore
- **id:** `58395d26-9193-430a-a297-f0fefbd57a36`
- **source:** onboarding
- **slug:** `b-b-pensieri-d-autore-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Campania, 151, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-pensieri-d-autore-campobasso
- **sito:** https://linktr.ee/pensieridautore
- **Google Maps:** https://maps.google.com/?cid=17364799339815284523&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-pensieri-d-autore-campobasso.it.html

### 12. B&B Primo a destra
- **id:** `960d39e1-541b-4296-be38-92230bbb20b9`
- **source:** onboarding
- **slug:** `b-b-primo-a-destra-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Monfalcone, 6/1° piano, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-primo-a-destra-campobasso
- **sito:** http://primoadestra.it/
- **Google Maps:** https://maps.google.com/?cid=5656427086367048049&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-primo-a-destra-campobasso.it.html

### 13. Casa degli Orefici
- **id:** `d78042e7-7e4b-4ed6-a879-981aeb9c45bc`
- **source:** onboarding
- **slug:** `casa-degli-orefici-campobasso`
- **città:** Campobasso
- **indirizzo:** Strada Orefici, 5/Primo Piano, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-degli-orefici-campobasso
- **sito:** https://stayspot.eu/casa-degli-orefici-campobasso
- **Google Maps:** https://maps.google.com/?cid=2494879785911622074&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-degli-orefici-campobasso.it.html

### 14. Central Campobasso
- **id:** `27bde71f-98d8-43fb-88b9-0a81067cdd96`
- **source:** onboarding
- **slug:** `central-campobasso-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Pisa, 27, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/central-campobasso-campobasso
- **sito:** http://www.centralapartmentcampobasso.com/
- **Google Maps:** https://maps.google.com/?cid=17431184515529096155&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/central-campobasso-campobasso.it.html

### 15. donguglielmo
- **id:** `de09b7d2-3f60-4b05-9816-bb9e3dae132d`
- **source:** onboarding
- **slug:** `donguglielmo-campobasso`
- **città:** Campobasso
- **indirizzo:** Strada Comunale Rione S. Vito, 15, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/donguglielmo-campobasso
- **sito:** http://www.donguglielmo.it/
- **Google Maps:** https://maps.google.com/?cid=246986178213549043&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/donguglielmo-campobasso.it.html

### 16. Essential Rooms
- **id:** `ff488a88-c388-4cc0-a37f-74f6204c7378`
- **source:** onboarding
- **slug:** `essential-rooms-campobasso`
- **città:** Campobasso
- **indirizzo:** Viale del Castello, 3, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/essential-rooms-campobasso
- **sito:** https://bit.ly/3TgYHwd
- **Google Maps:** https://maps.google.com/?cid=8673871729278631690&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/essential-rooms-campobasso.it.html

### 17. Hotel San Giorgio
- **id:** `238f9894-94f8-40f1-8cf8-4083d851282f`
- **source:** onboarding
- **slug:** `hotel-san-giorgio-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Insorti d'Ungheria, 38, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-san-giorgio-campobasso
- **sito:** http://www.hotelsangiorgiocampobasso.com/
- **Google Maps:** https://maps.google.com/?cid=17067596847103114976&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-san-giorgio-campobasso.it.html

### 18. ILBE bed & breakfast
- **id:** `8b5b7bf3-b258-4f5b-9147-bfeb9a8cffa4`
- **source:** onboarding
- **slug:** `ilbe-bed-breakfast-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Luigi D'Amato, 13h, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ilbe-bed-breakfast-campobasso
- **sito:** https://bookza.eu/ilbe-bed-breakfast-campobasso
- **Google Maps:** https://maps.google.com/?cid=11131127874485191796&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ilbe-bed-breakfast-campobasso.it.html

### 19. Residence Vazzieri
- **id:** `aa3ca45b-11a0-4c0d-b555-bff4730340f4`
- **source:** onboarding
- **slug:** `residence-vazzieri-campobasso`
- **città:** Campobasso
- **indirizzo:** V. L. Pirandello, 71/a, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-vazzieri-campobasso
- **sito:** http://www.residencevazzieri.it/
- **Google Maps:** https://maps.google.com/?cid=15128567526940477444&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-vazzieri-campobasso.it.html

### 20. Residenza Sant'Andrea
- **id:** `df057053-2bcc-411d-84e7-bfeec4973ae3`
- **source:** onboarding
- **slug:** `residenza-sant-andrea-campobasso`
- **città:** Campobasso
- **indirizzo:** Vico II Sant'Andrea, 7, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residenza-sant-andrea-campobasso
- **sito:** http://residenzasantandrea-campobasso.it/
- **Google Maps:** https://maps.google.com/?cid=14112929567803617533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residenza-sant-andrea-campobasso.it.html

### 21. Tenuta San Nicola
- **id:** `328e1895-d32e-412f-bef6-ffd08326c592`
- **source:** onboarding
- **slug:** `tenuta-san-nicola-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Sant'Antonio Abate, 264, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/tenuta-san-nicola-campobasso
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=787666086995927544&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/tenuta-san-nicola-campobasso.it.html

### 22. Villa Del Sole Inn B&B Residence
- **id:** `5a3cb985-6f8b-4970-815f-77d560c29712`
- **source:** onboarding
- **slug:** `villa-del-sole-inn-b-b-residence-campobasso`
- **città:** Campobasso
- **indirizzo:** Via Colle dell'Orso, 128/A, 86100 Campobasso CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-del-sole-inn-b-b-residence-campobasso
- **sito:** https://villadelsoleinn.it/
- **Google Maps:** https://maps.google.com/?cid=4185583685619970818&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-del-sole-inn-b-b-residence-campobasso.it.html

### 23. Agriturismo Baglio Làuria
- **id:** `156cc430-46c9-4f50-bbdd-4d869bf6987e`
- **source:** onboarding
- **slug:** `agriturismo-baglio-lauria-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** Contrada Cicccobriglio, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-baglio-lauria-campobello-di-licata
- **sito:** http://www.bagliolauria.com/
- **Google Maps:** https://maps.google.com/?cid=10157593177359354454&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-baglio-lauria-campobello-di-licata.it.html

### 24. Azienda Agricola Mandranova
- **id:** `10feb161-9a7b-44b7-a1ca-bb0e3c9f3e60`
- **source:** onboarding
- **slug:** `azienda-agricola-mandranova-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** SS 115, km 217, 92044 Palma di Montechiaro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/azienda-agricola-mandranova-campobello-di-licata
- **sito:** http://www.mandranova.com/
- **Google Maps:** https://maps.google.com/?cid=17599267456107542707&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/azienda-agricola-mandranova-campobello-di-licata.it.html

### 25. B&b V G
- **id:** `c31ea62f-bf81-49f2-921f-20522444ae3d`
- **source:** onboarding
- **slug:** `b-b-v-g-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** ma la struttura si trova 50 metri piu avanti sulla stessa strada seguite la strada fino al cancello con insegna V&Gti92044, Via Canicatti, 81, 92044 Palma di Montechiaro AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-v-g-campobello-di-licata
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=13021552827714542806&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-v-g-campobello-di-licata.it.html

### 26. La casa di Francesca
- **id:** `34fdc8f2-5ec4-4b16-a079-ae2146c82ae6`
- **source:** onboarding
- **slug:** `la-casa-di-francesca-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** Via Rosa Balistreri, 33, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-casa-di-francesca-campobello-di-licata
- **sito:** https://di-francesca.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=3349536618372742215&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-casa-di-francesca-campobello-di-licata.it.html

### 27. Marconi Rooms and Apartaments
- **id:** `2aa169c4-b140-42fe-8521-39d411100fd2`
- **source:** onboarding
- **slug:** `marconi-rooms-and-apartaments-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** Piazza Guglielmo Marconi, 3, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/marconi-rooms-and-apartaments-campobello-di-licata
- **sito:** https://www.booking.com/hotel/it/marconi-rooms-and-apartaments.it.html?aid=2369661&label=msn-dZzOqtOEGKxQwtSnzbqqtw-80127098566743%3Atikwd-80127272510247%3Aloc-93%3Aneo%3Amte%3Alp1812%3Adec%3Aqsbooking&sid=eeed14e2b13b9161d83ea5a965620d85&all_sr_blocks=1089957401_382292515_2_1_0;checkin=2023-10-26;checkout=2023-10-27;dest_id=-112799;dest_type=city;dist=0;group_adults=2;group_children=0;hapos=1;highlighted_blocks=1089957401_382292515_2_1_0;hpos=1;matching_block_id=1089957401_382292515_2_1_0;no_rooms=1;req_adults=2;req_children=0;room1=A%2CA;sb_price_type=total;sr_order=popularity;sr_pri_blocks=1089957401_382292515_2_1_0__5200;srepoch=1698315134;srpvid=07c547bd25ce06eb;type=total;ucfs=1&#hotelTmpl
- **Google Maps:** https://maps.google.com/?cid=10221507778893102913&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/marconi-rooms-and-apartaments-campobello-di-licata.it.html

### 28. Palazzo Bella
- **id:** `d46ac9f9-5391-4ea5-a88e-c7bcfd5ebbb0`
- **source:** onboarding
- **slug:** `palazzo-bella-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** Via Umberto, 29, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-bella-campobello-di-licata
- **sito:** http://www.palazzobella.it/
- **Google Maps:** https://maps.google.com/?cid=13517267985498783814&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-bella-campobello-di-licata.it.html

### 29. Zirafi affittacamere
- **id:** `fce4dd2d-24c6-4852-937c-29d76b3e89b3`
- **source:** onboarding
- **slug:** `zirafi-affittacamere-campobello-di-licata`
- **città:** Campobello di Licata
- **indirizzo:** Via Dalmazia, 21, 92023 Campobello di Licata AG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zirafi-affittacamere-campobello-di-licata
- **sito:** https://www.zirafiaffittacamere.com/
- **Google Maps:** https://maps.google.com/?cid=3940565045848645483&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zirafi-affittacamere-campobello-di-licata.it.html

### 30. B&B - Casa Vacanza Da Mati
- **id:** `44cdd803-7e19-404a-a9e5-7d502ae59326`
- **source:** onboarding
- **slug:** `b-b-casa-vacanza-da-mati-campobello-di-mazara`
- **città:** Campobello di Mazara
- **indirizzo:** Via Zara, 8, 91021 Campobello di Mazara TP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-casa-vacanza-da-mati-campobello-di-mazara
- **sito:** https://bbcasavacanzadamati.top/
- **Google Maps:** https://maps.google.com/?cid=3437384763598745238&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-casa-vacanza-da-mati-campobello-di-mazara.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

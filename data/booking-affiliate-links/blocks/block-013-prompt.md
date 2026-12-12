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

## Batch 013 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Giarvino Boutique Guest House & Ristorante
- **id:** `3c32327d-101b-45b2-a272-f2bda0fb620d`
- **source:** onboarding
- **slug:** `giarvino-boutique-guest-house-ristorante-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Str. dei Botti, 18, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/giarvino-boutique-guest-house-ristorante-acqui-terme
- **sito:** https://www.giarvino.it/
- **Google Maps:** https://maps.google.com/?cid=16287885792281825117&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/giarvino-boutique-guest-house-ristorante-acqui-terme.it.html

### 2. Habilita Villa Igea Residence Artemisia
- **id:** `226728c4-3dfb-42e4-a1a7-e6f487ce0d29`
- **source:** onboarding
- **slug:** `habilita-villa-igea-residence-artemisia-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Regione Valloria, 1, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/habilita-villa-igea-residence-artemisia-acqui-terme
- **sito:** https://habilita.it/acqui-terme-residence-artemisia/
- **Google Maps:** https://maps.google.com/?cid=17968546693349170247&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/habilita-villa-igea-residence-artemisia-acqui-terme.it.html

### 3. Hotel Acqui
- **id:** `ce937f8d-367d-4290-809a-e9a85531b46f`
- **source:** onboarding
- **slug:** `hotel-acqui-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Corso Bagni, 46, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-acqui-acqui-terme
- **sito:** http://www.hotelacqui.it/
- **Google Maps:** https://maps.google.com/?cid=3336979770065321373&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-acqui-acqui-terme.it.html

### 4. Hotel La Meridiana
- **id:** `98e8d967-11ce-4ae6-bb41-0cee57dae0d1`
- **source:** onboarding
- **slug:** `hotel-la-meridiana-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Piazza Duomo, 4, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-la-meridiana-acqui-terme
- **sito:** http://lameridianahotel.net/galleria/
- **Google Maps:** https://maps.google.com/?cid=17689649474040721274&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-la-meridiana-acqui-terme.it.html

### 5. Hotel Valentino Acqui Terme
- **id:** `4f502174-3734-4c18-8fc3-724801a31606`
- **source:** onboarding
- **slug:** `hotel-valentino-acqui-terme-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Passeggiata Fonte Fredda, 20, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-valentino-acqui-terme-acqui-terme
- **sito:** http://www.hotel-valentino.com/
- **Google Maps:** https://maps.google.com/?cid=8102487436434314179&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-valentino-acqui-terme-acqui-terme.it.html

### 6. Il Sambuco innamorato country house
- **id:** `69f344ab-f9a1-4fb5-b2f3-442d87089ede`
- **source:** onboarding
- **slug:** `il-sambuco-innamorato-country-house-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Via Luigi Ivaldi 34, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-sambuco-innamorato-country-house-acqui-terme
- **sito:** http://www.sambucoinnamorato.it/
- **Google Maps:** https://maps.google.com/?cid=10486733064124174364&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-sambuco-innamorato-country-house-acqui-terme.it.html

### 7. La Contea B&B
- **id:** `d96e575f-5bca-452b-93f7-c9932cc0e9cb`
- **source:** onboarding
- **slug:** `la-contea-b-b-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Str. Moirano, 140/A, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-contea-b-b-acqui-terme
- **sito:** https://instagram.com/la_contea_acqui_terme2023?igshid=YmMyMTA2M2Y=
- **Google Maps:** https://maps.google.com/?cid=484278148630764437&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-contea-b-b-acqui-terme.it.html

### 8. Verdmont
- **id:** `28fad73c-adfa-47c1-a44d-44f94e6235a2`
- **source:** onboarding
- **slug:** `verdmont-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Italia, Regione Faetta, 19/21, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/verdmont-acqui-terme
- **sito:** http://www.verdmont.co/
- **Google Maps:** https://maps.google.com/?cid=15272873269045942303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/verdmont-acqui-terme.it.html

### 9. Villa Gioia Country House
- **id:** `474015eb-1e35-4819-a44a-51d6227ad48e`
- **source:** onboarding
- **slug:** `villa-gioia-country-house-acqui-terme`
- **città:** Acqui Terme
- **indirizzo:** Passeggiata Fonte Fredda, 36b, 15011 Acqui Terme AL
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/villa-gioia-country-house-acqui-terme
- **sito:** http://www.villagioiacountryhouse.com/
- **Google Maps:** https://maps.google.com/?cid=3539583124408718948&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/villa-gioia-country-house-acqui-terme.it.html

### 10. Agriturismo 3 Elle Blues of Rivers
- **id:** `75571ab8-b3bf-424b-8547-70fd43593d21`
- **source:** onboarding
- **slug:** `agriturismo-3-elle-blues-of-rivers-acri`
- **città:** Acri
- **indirizzo:** Contrada Duglia, 60, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-3-elle-blues-of-rivers-acri
- **sito:** https://timothylovestotravel.com/agriturismo-tre-elle-italy
- **Google Maps:** https://maps.google.com/?cid=12758613393061895068&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-3-elle-blues-of-rivers-acri.it.html

### 11. B&B Sandro Pertini
- **id:** `d3dff0c1-d933-4d00-a764-ae5527e0f35e`
- **source:** onboarding
- **slug:** `b-b-sandro-pertini-acri`
- **città:** Acri
- **indirizzo:** Corso Sandro Pertini, 55, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sandro-pertini-acri
- **sito:** https://www.bbsandropertini.it/
- **Google Maps:** https://maps.google.com/?cid=13356646755902204533&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sandro-pertini-acri.it.html

### 12. Civico 185
- **id:** `32ce3900-dda6-4e38-ad39-fc91e00d06a2`
- **source:** onboarding
- **slug:** `civico-185-acri`
- **città:** Acri
- **indirizzo:** Viale della Repubblica, 185, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/civico-185-acri
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12207291712524123258&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/civico-185-acri.it.html

### 13. Hotel 660
- **id:** `af6ea00b-fe06-431c-857f-522a459b40bf`
- **source:** onboarding
- **slug:** `hotel-660-acri`
- **città:** Acri
- **indirizzo:** Contrada Cocozello, 96, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-660-acri
- **sito:** https://www.hotel660.it/
- **Google Maps:** https://maps.google.com/?cid=1247265105869105420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-660-acri.it.html

### 14. Hotel Ausonia
- **id:** `8c427b3f-2187-4b9b-b9c1-d3008098e6a6`
- **source:** onboarding
- **slug:** `hotel-ausonia-acri`
- **città:** Acri
- **indirizzo:** Contrada Chiubica, snc, 87064 Corigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ausonia-acri
- **sito:** https://hotel-ausonia.vacanzeinitalia.top/
- **Google Maps:** https://maps.google.com/?cid=10633010680020593757&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ausonia-acri.it.html

### 15. Hotel Tania
- **id:** `e8eaaeb8-8a87-4573-a8d3-6475c69137d8`
- **source:** onboarding
- **slug:** `hotel-tania-acri`
- **città:** Acri
- **indirizzo:** Contrada Mezzofato, 18, 87064 Cantinella CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-tania-acri
- **sito:** https://hotel-tania.comeviaggiare.top/
- **Google Maps:** https://maps.google.com/?cid=13409786300784734507&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-tania-acri.it.html

### 16. La Rosa dei Venti
- **id:** `4b27f153-65ca-4405-9226-916d520c612f`
- **source:** onboarding
- **slug:** `la-rosa-dei-venti-acri`
- **città:** Acri
- **indirizzo:** Via Don Giovanni Minzoni, 2, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-rosa-dei-venti-acri
- **sito:** https://guestcheckin.eu/la-rosa-dei-venti-acri
- **Google Maps:** https://maps.google.com/?cid=973329779297445823&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-rosa-dei-venti-acri.it.html

### 17. Le Stanze Di Nu Café
- **id:** `0cb90788-08cc-439a-8b26-5676da0ce32e`
- **source:** onboarding
- **slug:** `le-stanze-di-nu-cafe-acri`
- **città:** Acri
- **indirizzo:** Via Primavera di Praga, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-stanze-di-nu-cafe-acri
- **sito:** https://www.instagram.com/nucafe_acri?igsh=MWV6aWRwZDY3ZmJtdA==
- **Google Maps:** https://maps.google.com/?cid=12054522040121003519&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-stanze-di-nu-cafe-acri.it.html

### 18. Nunù Bed and Breakfast
- **id:** `c40d3754-ea7d-4ea1-b4f4-078a295ebfd8`
- **source:** onboarding
- **slug:** `nunu-bed-and-breakfast-acri`
- **città:** Acri
- **indirizzo:** Via Carlo Alberto Dalla Chiesa, 24/A, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nunu-bed-and-breakfast-acri
- **sito:** https://nunuacri.it/
- **Google Maps:** https://maps.google.com/?cid=15789844239696837511&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nunu-bed-and-breakfast-acri.it.html

### 19. Relais Il Mulino
- **id:** `0694e6bf-c3a7-4b8d-b713-eeb88b7c0d38`
- **source:** onboarding
- **slug:** `relais-il-mulino-acri`
- **città:** Acri
- **indirizzo:** Contrada Santa Domenica, Contrada Chiubbica, 87064 Corigliano CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-il-mulino-acri
- **sito:** https://relaisilmulinocorigliano.top/
- **Google Maps:** https://maps.google.com/?cid=9655176890736248536&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-il-mulino-acri.it.html

### 20. Residence Vittoria
- **id:** `2cbe1f59-5615-4eb3-9d29-d94084943503`
- **source:** onboarding
- **slug:** `residence-vittoria-acri`
- **città:** Acri
- **indirizzo:** Via Alcide de Gasperi, 375, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/residence-vittoria-acri
- **sito:** http://www.residence-vittoria.it/
- **Google Maps:** https://maps.google.com/?cid=11717541358880657540&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/residence-vittoria-acri.it.html

### 21. SUPERSONIK Hotel - Ristorante/Pizzeria
- **id:** `eed4d8db-12d6-401c-a713-a3791a8525af`
- **source:** onboarding
- **slug:** `supersonik-hotel-ristorante-pizzeria-acri`
- **città:** Acri
- **indirizzo:** Viale della Repubblica, 65, 87041 Acri CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/supersonik-hotel-ristorante-pizzeria-acri
- **sito:** http://www.supersonik.it/
- **Google Maps:** https://maps.google.com/?cid=11915278807424032549&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/supersonik-hotel-ristorante-pizzeria-acri.it.html

### 22. Agriturismo Cisogna
- **id:** `4c3c254e-f82e-4f3b-9712-052f012722fb`
- **source:** onboarding
- **slug:** `agriturismo-cisogna-acuto`
- **città:** Acuto
- **indirizzo:** SC Cisogna, 03012 San Filippo FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cisogna-acuto
- **sito:** http://www.agriturismocisogna.com/
- **Google Maps:** https://maps.google.com/?cid=13494993000915476102&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cisogna-acuto.it.html

### 23. Agriturismo Le Valli
- **id:** `8f1ad167-f0cb-4f5b-a689-95bea2853af3`
- **source:** onboarding
- **slug:** `agriturismo-le-valli-acuto`
- **città:** Acuto
- **indirizzo:** Via Prenestina, km 32.800, 03010 Acuto FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-le-valli-acuto
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=14051301180176885263&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-le-valli-acuto.it.html

### 24. La Panoramica
- **id:** `d01f4d51-e609-4ece-8332-079bc67046bd`
- **source:** onboarding
- **slug:** `la-panoramica-acuto`
- **città:** Acuto
- **indirizzo:** Via Capodimonte, 49, 03010 Acuto FR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-panoramica-acuto
- **sito:** https://centrostudibahai.zeevou.direct/
- **Google Maps:** https://maps.google.com/?cid=5567564184687352477&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-panoramica-acuto.it.html

### 25. AI PALMENTI B&B
- **id:** `13e14776-1354-479e-b72c-36d907200d95`
- **source:** onboarding
- **slug:** `ai-palmenti-b-b-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Roni, 13, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ai-palmenti-b-b-adelfia
- **sito:** https://bbaipalmenti.it/
- **Google Maps:** https://maps.google.com/?cid=14813237606214715304&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ai-palmenti-b-b-adelfia.it.html

### 26. Alla Niviera B&B Adelfia
- **id:** `82d747fc-b9fa-42b3-9cb1-4fba0ad6ee52`
- **source:** onboarding
- **slug:** `alla-niviera-b-b-adelfia-adelfia`
- **città:** Adelfia
- **indirizzo:** Niviera del Principe, Via Rosario Livatino, 38, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/alla-niviera-b-b-adelfia-adelfia
- **sito:** http://www.bballaniviera.it/
- **Google Maps:** https://maps.google.com/?cid=13283244444915662475&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/alla-niviera-b-b-adelfia-adelfia.it.html

### 27. B&B ACA Suite Luxury
- **id:** `0c9f12f2-dd5d-4949-837c-0ca608738352`
- **source:** onboarding
- **slug:** `b-b-aca-suite-luxury-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Ricchetti, 31, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-aca-suite-luxury-adelfia
- **sito:** https://www.acasuiteluxuryadelfia.it/
- **Google Maps:** https://maps.google.com/?cid=11863612788661609338&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-aca-suite-luxury-adelfia.it.html

### 28. B&B Don Franco
- **id:** `88b85aad-7cf9-420f-9c6b-12d656f2ea42`
- **source:** onboarding
- **slug:** `b-b-don-franco-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Rutigliano, 39, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-don-franco-adelfia
- **sito:** https://www.bbdonfranco.it/
- **Google Maps:** https://maps.google.com/?cid=8589386772339174324&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-don-franco-adelfia.it.html

### 29. B&B Due Rioni
- **id:** `516a15aa-b8f4-476b-8509-153bc3c36e21`
- **source:** onboarding
- **slug:** `b-b-due-rioni-adelfia`
- **città:** Adelfia
- **indirizzo:** Via Martiri di Via Fani, 3/B, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-due-rioni-adelfia
- **sito:** https://www.bbduerioni.it/
- **Google Maps:** https://maps.google.com/?cid=4843798141044078868&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-due-rioni-adelfia.it.html

### 30. B&B San Trifone
- **id:** `98c7a1f9-1cca-4fd7-ae50-2ff06dbb3831`
- **source:** onboarding
- **slug:** `b-b-san-trifone-adelfia`
- **città:** Adelfia
- **indirizzo:** Piazza Mercato, 25, 70010 Adelfia BA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-trifone-adelfia
- **sito:** http://www.bbsantrifone.it/
- **Google Maps:** https://maps.google.com/?cid=18277125631942463326&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-trifone-adelfia.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

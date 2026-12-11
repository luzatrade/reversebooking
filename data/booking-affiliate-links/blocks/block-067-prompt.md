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

## Batch 067 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. Pensione Sunnwend
- **id:** `146c460f-37e9-4a90-beba-cc50d84a6953`
- **source:** onboarding
- **slug:** `pensione-sunnwend-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** V. San Martino, 8, 39010 Prissiano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/pensione-sunnwend-andriano-andrian
- **sito:** https://www.sunnwend.com/
- **Google Maps:** https://maps.google.com/?cid=4850024249722093463&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/pensione-sunnwend-andriano-andrian.it.html

### 2. Rosengartenrhof
- **id:** `4d84d7c2-78c9-4188-b406-b5bdf2a25e2e`
- **source:** onboarding
- **slug:** `rosengartenrhof-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Via Wolfsthurn, 11, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/rosengartenrhof-andriano-andrian
- **sito:** https://www.rosengartenhof.com/
- **Google Maps:** https://maps.google.com/?cid=8596622333888879210&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/rosengartenrhof-andriano-andrian.it.html

### 3. Schwarzer Adler
- **id:** `2dc29d3e-28d6-459f-a55a-c1eb0c955d02`
- **source:** onboarding
- **slug:** `schwarzer-adler-andriano-andrian`
- **città:** Andriano/Andrian
- **indirizzo:** Piazza S. Urbano, 4, 39010 Andriano BZ
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/schwarzer-adler-andriano-andrian
- **sito:** https://www.schwarzeradler-andrian.net/
- **Google Maps:** https://maps.google.com/?cid=3449984481245927924&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/schwarzer-adler-andriano-andrian.it.html

### 4. Albergo La Madonnina
- **id:** `1d841f3f-956f-4d53-96b3-a4886a409eec`
- **source:** onboarding
- **slug:** `albergo-la-madonnina-anela`
- **città:** Anela
- **indirizzo:** Corso Presidente A. Segni, 11, 07020 Buddusò OT
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-madonnina-anela
- **sito:** https://www.lamadonninabudduso.com/
- **Google Maps:** https://maps.google.com/?cid=7147272101211508379&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-madonnina-anela.it.html

### 5. Monte Pirastru - Country Resort
- **id:** `6114258b-2bab-477c-8cab-300286a922d1`
- **source:** onboarding
- **slug:** `monte-pirastru-country-resort-anela`
- **città:** Anela
- **indirizzo:** Loc, 07010 Nughedu di San Nicolo' SS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/monte-pirastru-country-resort-anela
- **sito:** https://www.montepirastru.it/
- **Google Maps:** https://maps.google.com/?cid=16663100278000527857&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/monte-pirastru-country-resort-anela.it.html

### 6. Albergo Ampola
- **id:** `64cc73cb-1dce-484c-8cfb-0684372902f7`
- **source:** onboarding
- **slug:** `albergo-ampola-anfo`
- **città:** Anfo
- **indirizzo:** Via Str. per Tremalzo, 6, 38067 Tiarno di Sopra TN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-ampola-anfo
- **sito:** http://www.locandaampola.it/
- **Google Maps:** https://maps.google.com/?cid=16714646187594916459&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-ampola-anfo.it.html

### 7. B&B Re' Perone
- **id:** `4d91df0a-2514-42d4-8cbd-229744179da0`
- **source:** onboarding
- **slug:** `b-b-re-perone-anfo`
- **città:** Anfo
- **indirizzo:** Via S. Antonio, 48, 25070 Anfo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-re-perone-anfo
- **sito:** http://www.reperone.com/
- **Google Maps:** https://maps.google.com/?cid=16433128552228073763&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-re-perone-anfo.it.html

### 8. Bed & Breakfast Fiore
- **id:** `9a379c05-fcac-4138-8ec6-79a95b5a6bc3`
- **source:** onboarding
- **slug:** `bed-breakfast-fiore-anfo`
- **città:** Anfo
- **indirizzo:** Via Castello, 10, 25074 Crone BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-fiore-anfo
- **sito:** http://www.bbfiore-idro.com/
- **Google Maps:** https://maps.google.com/?cid=17657973759143049841&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-fiore-anfo.it.html

### 9. Bed and Breakfast "Porto Vecchio"
- **id:** `a4c3d684-02dd-4ad4-88b5-08c4c36351c1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-porto-vecchio-anfo`
- **città:** Anfo
- **indirizzo:** Via Lago, 13, 25070 Anfo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-porto-vecchio-anfo
- **sito:** http://www.portovecchioanfo.it/
- **Google Maps:** https://maps.google.com/?cid=4400527019193454267&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-porto-vecchio-anfo.it.html

### 10. Camere Zimmer al lago
- **id:** `6d854134-81f2-4b58-a75b-05b06e231975`
- **source:** onboarding
- **slug:** `camere-zimmer-al-lago-anfo`
- **città:** Anfo
- **indirizzo:** Via Lago, 12, 25070 Anfo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camere-zimmer-al-lago-anfo
- **sito:** http://www.mabellini.it/
- **Google Maps:** https://maps.google.com/?cid=4279335950050946594&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camere-zimmer-al-lago-anfo.it.html

### 11. Hotel Adria Resort
- **id:** `e2eb8abd-6c4f-43e1-83eb-5964744c6a3f`
- **source:** onboarding
- **slug:** `hotel-adria-resort-anfo`
- **città:** Anfo
- **indirizzo:** Piazza Caduti, 4, 25088 Toscolano Maderno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-adria-resort-anfo
- **sito:** http://www.adriaresort.it/
- **Google Maps:** https://maps.google.com/?cid=8731102339858801532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-adria-resort-anfo.it.html

### 12. Hotel Sorriso
- **id:** `013dac90-1018-422a-b8f8-48646062a662`
- **source:** onboarding
- **slug:** `hotel-sorriso-anfo`
- **città:** Anfo
- **indirizzo:** Via Religione, 5, 25088 Toscolano Maderno BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-sorriso-anfo
- **sito:** http://www.hotelsorriso.de/?utm_source=googlemybusiness&utm_medium=mybusiness
- **Google Maps:** https://maps.google.com/?cid=1463886795191180607&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-sorriso-anfo.it.html

### 13. Lago Idro Glamping Boutique by Vacanze col cuore
- **id:** `cb52dec5-f03a-4a81-ab3f-784d981c2f2a`
- **source:** onboarding
- **slug:** `lago-idro-glamping-boutique-by-vacanze-col-cuore-anfo`
- **città:** Anfo
- **indirizzo:** Via Carlo Alberto dalla Chiesa, 7, 25070 Anfo BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lago-idro-glamping-boutique-by-vacanze-col-cuore-anfo
- **sito:** https://www.vacanzecolcuore.com/it/resort/lago-idro-glamping-boutique
- **Google Maps:** https://maps.google.com/?cid=497450818124141060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lago-idro-glamping-boutique-by-vacanze-col-cuore-anfo.it.html

### 14. Locanda Genzianella
- **id:** `dcf9e8b2-e426-49b1-8d01-dc3bcd58eaf2`
- **source:** onboarding
- **slug:** `locanda-genzianella-anfo`
- **città:** Anfo
- **indirizzo:** Via dei Patrioti, 40, 25084 Costa BS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/locanda-genzianella-anfo
- **sito:** https://www.locandagenzianella.it/
- **Google Maps:** https://maps.google.com/?cid=6233041662929144284&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/locanda-genzianella-anfo.it.html

### 15. Cascina Armonia
- **id:** `12b5f3aa-34f7-4550-aad8-7cdc47b91143`
- **source:** onboarding
- **slug:** `cascina-armonia-angera`
- **città:** Angera
- **indirizzo:** Via Milano, 84, 21021 Angera VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-armonia-angera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16330848473004857708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-armonia-angera.it.html

### 16. Cascina Canée
- **id:** `3b42da1c-1e8b-41ba-be43-afcfad853f97`
- **source:** onboarding
- **slug:** `cascina-canee-angera`
- **città:** Angera
- **indirizzo:** Via Prato Chiuso, 36, 21021 Angera VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-canee-angera
- **sito:** http://www.cascinacanee.com/
- **Google Maps:** https://maps.google.com/?cid=13059678168769450279&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-canee-angera.it.html

### 17. Hotel dei Tigli - Angera
- **id:** `9b8f0446-2b74-451a-8172-11d0458321b5`
- **source:** onboarding
- **slug:** `hotel-dei-tigli-angera-angera`
- **città:** Angera
- **indirizzo:** Via Paletta, 20, 21021 Angera VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dei-tigli-angera-angera
- **sito:** https://www.hoteldeitigli.com/
- **Google Maps:** https://maps.google.com/?cid=15112909200104730890&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dei-tigli-angera-angera.it.html

### 18. Hotel Pavone
- **id:** `00229aef-5ef4-4685-9674-4458fcee2386`
- **source:** onboarding
- **slug:** `hotel-pavone-angera`
- **città:** Angera
- **indirizzo:** Via Borromeo Federico, 10, 21021 Angera VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-pavone-angera
- **sito:** http://www.hotelpavone.it/
- **Google Maps:** https://maps.google.com/?cid=1046545391493867826&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-pavone-angera.it.html

### 19. Hotel Ponti Angera
- **id:** `682ac2ba-326a-4b3f-8321-bf946b4ed6f1`
- **source:** onboarding
- **slug:** `hotel-ponti-angera-angera`
- **città:** Angera
- **indirizzo:** Piazza Garibaldi, 21, 21021 Angera VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ponti-angera-angera
- **sito:** https://www.hotelponti.it/
- **Google Maps:** https://maps.google.com/?cid=13038319219071417963&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ponti-angera-angera.it.html

### 20. Poggio del poeta
- **id:** `c9e183e6-f15e-4d39-9f5d-f890a57f127d`
- **source:** onboarding
- **slug:** `poggio-del-poeta-angera`
- **città:** Angera
- **indirizzo:** Via Ai Pozzi, 21021 Barzola VA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/poggio-del-poeta-angera
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10214620662283388794&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/poggio-del-poeta-angera.it.html

### 21. Affittacamere "44 Ricci"
- **id:** `b42e65ff-8899-4eb5-9f2a-a5ce16756c4e`
- **source:** onboarding
- **slug:** `affittacamere-44-ricci-anghiari`
- **città:** Anghiari
- **indirizzo:** Corso Giacomo Matteotti, 44, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-44-ricci-anghiari
- **sito:** https://44-ricci.italiadreams.top/
- **Google Maps:** https://maps.google.com/?cid=9037013206398943510&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-44-ricci-anghiari.it.html

### 22. Affittacamere Bellavista
- **id:** `2a345105-cc06-417c-9a21-3275d229c2c1`
- **source:** onboarding
- **slug:** `affittacamere-bellavista-anghiari`
- **città:** Anghiari
- **indirizzo:** Via della Bozzia, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-bellavista-anghiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7952461010336583914&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-bellavista-anghiari.it.html

### 23. Affittacamere Casa Margherita
- **id:** `03e3fec4-05fd-4b3a-9979-4146b01f9302`
- **source:** onboarding
- **slug:** `affittacamere-casa-margherita-anghiari`
- **città:** Anghiari
- **indirizzo:** Via del Comune, 14, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casa-margherita-anghiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9979088004877149132&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casa-margherita-anghiari.it.html

### 24. Affittacamere Casa Sofia
- **id:** `a5f29a80-b3c6-4c58-83a9-4815c919a9d9`
- **source:** onboarding
- **slug:** `affittacamere-casa-sofia-anghiari`
- **città:** Anghiari
- **indirizzo:** Via Infrantoio, 45, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-casa-sofia-anghiari
- **sito:** http://affittacamere-casa-sofia.alloggiotoscana.it/
- **Google Maps:** https://maps.google.com/?cid=3099082820438117128&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-casa-sofia-anghiari.it.html

### 25. AGRITURISMO PODERE TOVARI
- **id:** `9df0a975-2fcd-41ed-8e42-1158040cc14a`
- **source:** onboarding
- **slug:** `agriturismo-podere-tovari-caprese-michelangelo`
- **città:** Anghiari
- **indirizzo:** Via Motina bassa, 68, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-podere-tovari-caprese-michelangelo
- **sito:** https://www.poderetovari.com/
- **Google Maps:** https://maps.google.com/?cid=674570042360472020&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-podere-tovari-caprese-michelangelo.it.html

### 26. Agriturismo Terre di Anghiari
- **id:** `44e11576-48f6-4e60-9a7d-534ced5123c5`
- **source:** onboarding
- **slug:** `agriturismo-terre-di-anghiari-anghiari`
- **città:** Anghiari
- **indirizzo:** Via di Motina, 94, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-di-anghiari-anghiari
- **sito:** http://www.terredianghiari.com/
- **Google Maps:** https://maps.google.com/?cid=14030164042315407121&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-di-anghiari-anghiari.it.html

### 27. Agriturismo Terre di Beba _ Wine & Hospitality
- **id:** `d9dcca97-6876-4223-9065-c794b915c347`
- **source:** onboarding
- **slug:** `agriturismo-terre-di-beba-wine-hospitality-anghiari`
- **città:** Anghiari
- **indirizzo:** loc. la casaccia, 10, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-terre-di-beba-wine-hospitality-anghiari
- **sito:** http://www.lacasacciaagriturismo.it/
- **Google Maps:** https://maps.google.com/?cid=13879089233429904584&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-terre-di-beba-wine-hospitality-anghiari.it.html

### 28. Albergo La Meridiana di Chieli Mario
- **id:** `c8ecd1fe-4da9-4f8a-9ce4-bfe8f44cbfcf`
- **source:** onboarding
- **slug:** `albergo-la-meridiana-di-chieli-mario-anghiari`
- **città:** Anghiari
- **indirizzo:** Piazza IV Novembre, 8, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/albergo-la-meridiana-di-chieli-mario-anghiari
- **sito:** https://hotellameridiana.it/
- **Google Maps:** https://maps.google.com/?cid=12903057795411388282&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/albergo-la-meridiana-di-chieli-mario-anghiari.it.html

### 29. Anghiari
- **id:** `bd51a9bb-271e-46e8-b9c6-91305279a4c4`
- **source:** onboarding
- **slug:** `anghiari-anghiari`
- **città:** Anghiari
- **indirizzo:** 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anghiari-anghiari
- **sito:** https://www.itcasa.it/en/immobile/casale-del-colle-2-37398/
- **Google Maps:** https://maps.google.com/?cid=7799614529722248319&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anghiari-anghiari.it.html

### 30. Anghiari Hotel
- **id:** `4d18394f-48af-4296-b6d1-046afebdd641`
- **source:** onboarding
- **slug:** `anghiari-hotel-anghiari`
- **città:** Anghiari
- **indirizzo:** Via della Battaglia, 16, 52031 Anghiari AR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/anghiari-hotel-anghiari
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=6430824285907758788&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/anghiari-hotel-anghiari.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

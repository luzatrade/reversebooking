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

## Batch 179 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. YolkiPalki CAMPING VILLAGE
- **id:** `95a29062-3815-4bf4-b6b3-fe9f1f6a4c7c`
- **source:** onboarding
- **slug:** `yolkipalki-camping-village-bognanco`
- **città:** Bognanco
- **indirizzo:** Localita' Alpe Gomba, 21, 28842 Bognanco VB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/yolkipalki-camping-village-bognanco
- **sito:** https://yolkipalki.it/
- **Google Maps:** https://maps.google.com/?cid=10271992487705350393&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/yolkipalki-camping-village-bognanco.it.html

### 2. Bogogno Golf Resort (Hotel 4 Stelle)
- **id:** `76771fc0-4304-4766-8458-7f50bf264632`
- **source:** onboarding
- **slug:** `bogogno-golf-resort-hotel-4-stelle-bogogno`
- **città:** Bogogno
- **indirizzo:** Via San Isidoro, 1, 28010 Bogogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bogogno-golf-resort-hotel-4-stelle-bogogno
- **sito:** http://www.bogognogolfresort.com/
- **Google Maps:** https://maps.google.com/?cid=16096907910142522810&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bogogno-golf-resort-hotel-4-stelle-bogogno.it.html

### 3. Cascina Del Tempo Sospeso
- **id:** `acebfd25-cf39-41cf-8a08-ffa9e851461f`
- **source:** onboarding
- **slug:** `cascina-del-tempo-sospeso-bogogno`
- **città:** Bogogno
- **indirizzo:** Via Casale Montecchio, 11, 28010 Bogogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-del-tempo-sospeso-bogogno
- **sito:** http://cascinadeltemposospeso.com/
- **Google Maps:** https://maps.google.com/?cid=1242884748491819455&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-del-tempo-sospeso-bogogno.it.html

### 4. Il Glicine Centenario
- **id:** `830b38a4-d35a-4eaf-832d-9f04f2ac8a8f`
- **source:** onboarding
- **slug:** `il-glicine-centenario-bogogno`
- **città:** Bogogno
- **indirizzo:** Via Casale Montecchio, 24/A, 28010 Bogogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-glicine-centenario-bogogno
- **sito:** http://ilglicinecentenario.it/
- **Google Maps:** https://maps.google.com/?cid=6063214578292192101&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-glicine-centenario-bogogno.it.html

### 5. Relais Cà Nova
- **id:** `0cb5fc55-c875-4aa3-9263-6fe2886dc4cf`
- **source:** onboarding
- **slug:** `relais-ca-nova-bogogno`
- **città:** Bogogno
- **indirizzo:** Via IV Novembre, 31, 28010 Bogogno NO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/relais-ca-nova-bogogno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=15752501179860333486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/relais-ca-nova-bogogno.it.html

### 6. Agrodolce
- **id:** `e37871c1-6f04-49c2-bd94-f85decf4f8f6`
- **source:** onboarding
- **slug:** `agrodolce-boissano`
- **città:** Boissano
- **indirizzo:** Via Marici, 143, 17020 Boissano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agrodolce-boissano
- **sito:** https://agrodolce.mystrikingly.com/
- **Google Maps:** https://maps.google.com/?cid=3566989097244119429&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agrodolce-boissano.it.html

### 7. Cà da Franca
- **id:** `6b844768-9927-4b0f-8a8e-12f42713e8fb`
- **source:** onboarding
- **slug:** `ca-da-franca-boissano`
- **città:** Boissano
- **indirizzo:** Via Tricolore d' Italia, 17020 Boissano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ca-da-franca-boissano
- **sito:** https://www.bbcadafranca.it/
- **Google Maps:** https://maps.google.com/?cid=11519925377400675350&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ca-da-franca-boissano.it.html

### 8. Gemy
- **id:** `b320c6b8-302b-4f1a-9327-b66421811329`
- **source:** onboarding
- **slug:** `gemy-boissano`
- **città:** Boissano
- **indirizzo:** Via Buragi, 10, 17020 Boissano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/gemy-boissano
- **sito:** https://www.gemybb.com/
- **Google Maps:** https://maps.google.com/?cid=2519067599836898357&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/gemy-boissano.it.html

### 9. Peter Pan
- **id:** `f0da0697-98a3-4652-8db3-43dee72c876f`
- **source:** onboarding
- **slug:** `peter-pan-boissano`
- **città:** Boissano
- **indirizzo:** Via Coste Rosse, 8, 17020 Boissano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/peter-pan-boissano
- **sito:** https://rafaelstravelexperience.com/agriturismo-peterpan-italy
- **Google Maps:** https://maps.google.com/?cid=9410700428335497090&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/peter-pan-boissano.it.html

### 10. Zac House
- **id:** `415d9c9b-73fc-40ff-b10c-464216d87324`
- **source:** onboarding
- **slug:** `zac-house-boissano`
- **città:** Boissano
- **indirizzo:** Via Morette, 28, 17020 Boissano SV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/zac-house-boissano
- **sito:** http://www.zachouse.it/
- **Google Maps:** https://maps.google.com/?cid=2998460081495536552&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/zac-house-boissano.it.html

### 11. Antica Fonte
- **id:** `f8b13233-3740-4c8e-ab49-6452985cfa22`
- **source:** onboarding
- **slug:** `antica-fonte-bojano`
- **città:** Bojano
- **indirizzo:** Via S. Bartolomeo, 330, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/antica-fonte-bojano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=10757665253821579766&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/antica-fonte-bojano.it.html

### 12. B&B Bovianum
- **id:** `44d3657f-690b-481d-8901-5c84edf6a311`
- **source:** onboarding
- **slug:** `b-b-bovianum-bojano`
- **città:** Bojano
- **indirizzo:** Corso F. Amatuzio, 155, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-bovianum-bojano
- **sito:** https://amandastraveltips.com/b-amp-b-bovianum-italy
- **Google Maps:** https://maps.google.com/?cid=14229388383311149094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-bovianum-bojano.it.html

### 13. B&B La Piazzetta, Bojano (CB)
- **id:** `64e277b2-532a-4f48-b26b-5353a6c649aa`
- **source:** onboarding
- **slug:** `b-b-la-piazzetta-bojano-cb-bojano`
- **città:** Bojano
- **indirizzo:** Piazza Roma, 27, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-la-piazzetta-bojano-cb-bojano
- **sito:** http://www.bojano-beb.it/
- **Google Maps:** https://maps.google.com/?cid=15967906420819861253&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-la-piazzetta-bojano-cb-bojano.it.html

### 14. B&B MoMa RG Bojano Piazza
- **id:** `65aa23ab-88c1-4a3c-8d9f-fdb01e18f623`
- **source:** onboarding
- **slug:** `b-b-moma-rg-bojano-piazza-bojano`
- **città:** Bojano
- **indirizzo:** Piazza Roma, 5, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-moma-rg-bojano-piazza-bojano
- **sito:** https://hotel.momaroofgarden.it/
- **Google Maps:** https://maps.google.com/?cid=4650721148122744494&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-moma-rg-bojano-piazza-bojano.it.html

### 15. B&B MR Living
- **id:** `9cc23b71-9771-4a4c-b91b-c17d9c4de1e0`
- **source:** onboarding
- **slug:** `b-b-mr-living-bojano`
- **città:** Bojano
- **indirizzo:** Via Colonno, 90, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-mr-living-bojano
- **sito:** https://mrlivingbeb.wixsite.com/mrlivingbeb
- **Google Maps:** https://maps.google.com/?cid=16227118392339921858&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-mr-living-bojano.it.html

### 16. B&B Nelle stanze del Matese
- **id:** `d7c5a433-e442-4fc0-9d91-a8044061dd85`
- **source:** onboarding
- **slug:** `b-b-nelle-stanze-del-matese-bojano`
- **città:** Bojano
- **indirizzo:** via Taddeo, 50, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-nelle-stanze-del-matese-bojano
- **sito:** http://www.nellestanzedelmatese.com/
- **Google Maps:** https://maps.google.com/?cid=14699624973858093744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-nelle-stanze-del-matese-bojano.it.html

### 17. B&B Santo Stefano
- **id:** `814d2923-1a45-4f7b-af4b-08deaad5056b`
- **source:** onboarding
- **slug:** `b-b-santo-stefano-bojano`
- **città:** Bojano
- **indirizzo:** Via Moscatelli, 38, 86100 Santo Stefano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-santo-stefano-bojano
- **sito:** http://bandbsantostefano.it/
- **Google Maps:** https://maps.google.com/?cid=821681639787456295&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-santo-stefano-bojano.it.html

### 18. B&B Sul Corso
- **id:** `71f73e78-3965-4ea9-b577-39cb2d4b0956`
- **source:** onboarding
- **slug:** `b-b-sul-corso-bojano`
- **città:** Bojano
- **indirizzo:** Corso F. Amatuzio, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-sul-corso-bojano
- **sito:** https://www.booking.com/hotel/it/al-corso-bojano.it.html?label=gen173nr-1FCAsocUIPYWwtY29yc28tYm9qYW5vSBRYBGhxiAEBmAEUuAEYyAEP2AEB6AEB-AEDiAIBqAIEuAKh1eCgBsACAdICJDNjMmM0ZWFmLTAzMDItNDJhZC1hNTlmLTc3NGY4Mzg4MzNmZdgCBeACAQ&sid=4118758783f0816288a185f25de6563d&dist=0&group_adults=2&group_children=0&keep_landing=1&no_rooms=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=8915837400546373427&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-sul-corso-bojano.it.html

### 19. Boutique Hotel Palazzo Corso Umberto
- **id:** `76534017-0d42-4964-b080-586629afe0a3`
- **source:** onboarding
- **slug:** `boutique-hotel-palazzo-corso-umberto-bojano`
- **città:** Bojano
- **indirizzo:** Corso Umberto I, 19, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/boutique-hotel-palazzo-corso-umberto-bojano
- **sito:** http://www.palazzocorsoumberto.it/
- **Google Maps:** https://maps.google.com/?cid=7937951038049154785&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/boutique-hotel-palazzo-corso-umberto-bojano.it.html

### 20. Casetta Margret
- **id:** `af3a93ee-7482-4988-bb16-37b1a1af0b60`
- **source:** onboarding
- **slug:** `casetta-margret-bojano`
- **città:** Bojano
- **indirizzo:** Tratturo Contrada, Via Porcareccia, 15, 86020 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casetta-margret-bojano
- **sito:** https://margret.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=10893284084330506621&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casetta-margret-bojano.it.html

### 21. La Dimora del Passato
- **id:** `f237472c-1123-4d79-9d3c-7e68478d566b`
- **source:** onboarding
- **slug:** `la-dimora-del-passato-bojano`
- **città:** Bojano
- **indirizzo:** via Chiovitti, 34, 86021 Castellone CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-dimora-del-passato-bojano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=2272564258730920663&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-dimora-del-passato-bojano.it.html

### 22. Le Finestre sulla Piazza
- **id:** `43d06db4-c2e6-4e2c-b556-8deef8bbce0d`
- **source:** onboarding
- **slug:** `le-finestre-sulla-piazza-bojano`
- **città:** Bojano
- **indirizzo:** Corso F. Amatuzio, 6, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-finestre-sulla-piazza-bojano
- **sito:** https://sullapiazza.tripcombined.com/
- **Google Maps:** https://maps.google.com/?cid=6496512028539298480&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-finestre-sulla-piazza-bojano.it.html

### 23. Maison Brunetti
- **id:** `265e7c3d-d866-4e7a-824d-56f44b02c356`
- **source:** onboarding
- **slug:** `maison-brunetti-cantalupo-nel-sannio`
- **città:** Bojano
- **indirizzo:** Località Pulsone, 30, 86021 Bojano CB
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/maison-brunetti-cantalupo-nel-sannio
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12875659672850964946&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/maison-brunetti-cantalupo-nel-sannio.it.html

### 24. Agriturismo La Villa
- **id:** `1d98ec29-2af0-48cf-a7fe-dc58e2e99a32`
- **source:** onboarding
- **slug:** `agriturismo-la-villa-bolano`
- **città:** Bolano
- **indirizzo:** Villa Località, 30, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-la-villa-bolano
- **sito:** https://www.hotelsitalic.com/agriturismo-la-villa/
- **Google Maps:** https://maps.google.com/?cid=8682443748334490219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-la-villa-bolano.it.html

### 25. Agriturismo Paradiso di San Prospero
- **id:** `d1b97cdf-c4e3-4a11-b2bd-afae72387697`
- **source:** onboarding
- **slug:** `agriturismo-paradiso-di-san-prospero-bolano`
- **città:** Bolano
- **indirizzo:** Via Meretta, 17, 19020 Bottagna SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-paradiso-di-san-prospero-bolano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=4731211473470199145&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-paradiso-di-san-prospero-bolano.it.html

### 26. B&B Amici - Bed and Breakfast La Spezia
- **id:** `39c75e92-3b27-4b13-9c69-b8ce108ca705`
- **source:** onboarding
- **slug:** `b-b-amici-bed-and-breakfast-la-spezia-bolano`
- **città:** Bolano
- **indirizzo:** Via Provinciale Spezia, 116, 19020 Piano di Valeriano-bottagna SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-amici-bed-and-breakfast-la-spezia-bolano
- **sito:** https://www.bnbamici.it/
- **Google Maps:** https://maps.google.com/?cid=14804927031606710677&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-amici-bed-and-breakfast-la-spezia-bolano.it.html

### 27. B&B Buio Pesto IT011004C1ZMS2M9OQ
- **id:** `b8ed99d9-57e7-48ba-bf3b-ea3789c12cfa`
- **source:** onboarding
- **slug:** `b-b-buio-pesto-it011004c1zms2m9oq-bolano`
- **città:** Bolano
- **indirizzo:** Via Feletta, 22, 19020 Ceparana SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-buio-pesto-it011004c1zms2m9oq-bolano
- **sito:** http://beb.it/buiopesto
- **Google Maps:** https://maps.google.com/?cid=9508872288066495517&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-buio-pesto-it011004c1zms2m9oq-bolano.it.html

### 28. B&B Gli Oleandri
- **id:** `351278ce-69e3-4e89-9346-285b7a37baee`
- **source:** onboarding
- **slug:** `b-b-gli-oleandri-bolano`
- **città:** Bolano
- **indirizzo:** Via Nuova, 47, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-gli-oleandri-bolano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=17549630405314827224&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-gli-oleandri-bolano.it.html

### 29. Borgovecchio
- **id:** `c61c27fc-ebad-4883-b2a4-6ba848c271f4`
- **source:** onboarding
- **slug:** `borgovecchio-bolano`
- **città:** Bolano
- **indirizzo:** Via Borgovecchio, 10, 19020 Bolano SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/borgovecchio-bolano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=698547344421471352&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/borgovecchio-bolano.it.html

### 30. Elicrim
- **id:** `3dc802d1-36b1-494a-81c0-d34899653371`
- **source:** onboarding
- **slug:** `elicrim-bolano`
- **città:** Bolano
- **indirizzo:** Via Alessandro Volta, 23, 19037 Santo Stefano di Magra SP
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/elicrim-bolano
- **sito:** http://www.elicrim.it/
- **Google Maps:** https://maps.google.com/?cid=954600183306534219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/elicrim-bolano.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

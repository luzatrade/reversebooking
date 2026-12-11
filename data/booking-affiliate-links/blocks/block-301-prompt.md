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

## Batch 301 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. B&B Daniela
- **id:** `dcc6c7de-7978-4ef8-a129-6a53751c22e0`
- **source:** onboarding
- **slug:** `b-b-daniela-cariati`
- **città:** Cariati
- **indirizzo:** Via Stabilimento, 96, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-daniela-cariati
- **sito:** https://sites.google.com/view/danielabebcariati
- **Google Maps:** https://maps.google.com/?cid=15916099030174341440&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-daniela-cariati.it.html

### 2. B&B Fiore di Cappero by Calabria Stay
- **id:** `ac5dc9e1-5ef3-4f07-955d-dbc60d4acbda`
- **source:** onboarding
- **slug:** `b-b-fiore-di-cappero-by-calabria-stay-cariati`
- **città:** Cariati
- **indirizzo:** via 49° Fanteria, 20, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-fiore-di-cappero-by-calabria-stay-cariati
- **sito:** https://aloisstraveltips.com/b-amp-b-fiore-di-cappero-italy
- **Google Maps:** https://maps.google.com/?cid=2432920418389163587&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-fiore-di-cappero-by-calabria-stay-cariati.it.html

### 3. B&B SAN LORENZO CARIATI
- **id:** `c7400e4d-2e98-402b-bbc6-8c771db48008`
- **source:** onboarding
- **slug:** `b-b-san-lorenzo-cariati-cariati`
- **città:** Cariati
- **indirizzo:** Via Cesare Battisti, via lungomare Cristoforo Colombo, 6, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-san-lorenzo-cariati-cariati
- **sito:** https://www.bebsanlorenzocariati.it/
- **Google Maps:** https://maps.google.com/?cid=2253237056496786720&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-san-lorenzo-cariati-cariati.it.html

### 4. Corte dei Greci Resort & Spa
- **id:** `c1a244d9-ce44-4fa2-bae7-a2cb58da4968`
- **source:** onboarding
- **slug:** `corte-dei-greci-resort-spa-cariati`
- **città:** Cariati
- **indirizzo:** Piana dei Greci, 87062 Cariati Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/corte-dei-greci-resort-spa-cariati
- **sito:** https://www.cortedeigreci.eu/
- **Google Maps:** https://maps.google.com/?cid=18277782350873400532&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/corte-dei-greci-resort-spa-cariati.it.html

### 5. Costa Elisabeth Hotel Club Village
- **id:** `4d89a38e-404b-4e93-9059-224bde237892`
- **source:** onboarding
- **slug:** `costa-elisabeth-hotel-club-village-cariati`
- **città:** Cariati
- **indirizzo:** S.da Statale 106 Jonica, 88813 Cirò KR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/costa-elisabeth-hotel-club-village-cariati
- **sito:** http://www.costaelisabeth.it/
- **Google Maps:** https://maps.google.com/?cid=15130881574677367075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/costa-elisabeth-hotel-club-village-cariati.it.html

### 6. Hotel Village Paradise
- **id:** `9fb6ea0f-615e-4e00-a313-05ac8bb3c85d`
- **source:** onboarding
- **slug:** `hotel-village-paradise-cariati`
- **città:** Cariati
- **indirizzo:** S.da Statale 106 Jonica, 106, 87060 Mandatoriccio Mare CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-village-paradise-cariati
- **sito:** http://www.hotelvillageparadise.it/
- **Google Maps:** https://maps.google.com/?cid=9915383977916505336&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-village-paradise-cariati.it.html

### 7. NETTUNO | Hotel Ristorante Pizzeria Lido Balneare
- **id:** `e337314d-0cfd-42e0-ba3e-a43b3eb2e98f`
- **source:** onboarding
- **slug:** `nettuno-hotel-ristorante-pizzeria-lido-balneare-cariati`
- **città:** Cariati
- **indirizzo:** Via Cristoforo Colombo, 22, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/nettuno-hotel-ristorante-pizzeria-lido-balneare-cariati
- **sito:** https://www.hotelscheck-in.com/nettunocariati/it/
- **Google Maps:** https://maps.google.com/?cid=747808653232333789&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/nettuno-hotel-ristorante-pizzeria-lido-balneare-cariati.it.html

### 8. Palazzo Fiorentini Charme Hotel
- **id:** `04a37e4d-5d7c-4bfd-8d90-22a84d42b676`
- **source:** onboarding
- **slug:** `palazzo-fiorentini-charme-hotel-cariati`
- **città:** Cariati
- **indirizzo:** Via Fiorentini, 32, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-fiorentini-charme-hotel-cariati
- **sito:** https://www.palazzofiorentini.it/
- **Google Maps:** https://maps.google.com/?cid=5630207093340216058&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-fiorentini-charme-hotel-cariati.it.html

### 9. Palazzo Mascambruno
- **id:** `6147bb0b-cbc2-4760-99a9-3a0d7df5f1a4`
- **source:** onboarding
- **slug:** `palazzo-mascambruno-cariati`
- **città:** Cariati
- **indirizzo:** Via Giuseppe Garibaldi, 59, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-mascambruno-cariati
- **sito:** http://www.palazzomascambruno.it/
- **Google Maps:** https://maps.google.com/?cid=6104394965539466582&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-mascambruno-cariati.it.html

### 10. San Pio Bed & Breakfast B&B
- **id:** `f0a10357-428b-45e0-a0e0-f436e98e6fe7`
- **source:** onboarding
- **slug:** `san-pio-bed-breakfast-b-b-cariati`
- **città:** Cariati
- **indirizzo:** Piazza Altiero Spinelli, 8, 87062 Cariati CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/san-pio-bed-breakfast-b-b-cariati
- **sito:** http://www.bebsanpio.it/
- **Google Maps:** https://maps.google.com/?cid=11755103408168842780&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/san-pio-bed-breakfast-b-b-cariati.it.html

### 11. Vascellero Club Resort
- **id:** `b0265562-a822-4be6-bacd-36b91dd58c69`
- **source:** onboarding
- **slug:** `vascellero-club-resort-cariati`
- **città:** Cariati
- **indirizzo:** Contrada Vascellero, 87062 Cariati Marina CS
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/vascellero-club-resort-cariati
- **sito:** https://www.vascellero.it/
- **Google Maps:** https://maps.google.com/?cid=4053131748989743759&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/vascellero-club-resort-cariati.it.html

### 12. Dimora 1924
- **id:** `01f48899-fa6d-46d5-b7c4-57fc9ca54988`
- **source:** onboarding
- **slug:** `dimora-1924-carife`
- **città:** Carife
- **indirizzo:** Via Capitano Clementi, Via Croce, 2, 83040 Carife AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/dimora-1924-carife
- **sito:** https://www.facebook.com/profile.php?id=61562038383908
- **Google Maps:** https://maps.google.com/?cid=10838123867845725474&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/dimora-1924-carife.it.html

### 13. Il Palazzo Marchesale
- **id:** `37180d8a-84c4-40ba-915b-5af6337feac5`
- **source:** onboarding
- **slug:** `il-palazzo-marchesale-carife`
- **città:** Carife
- **indirizzo:** Via avvocato Michele Contardi, 1/int. 2, 83040 Carife AV
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-palazzo-marchesale-carife
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=12889060525688946156&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-palazzo-marchesale-carife.it.html

### 14. Affittacamere Carignano: Tra Menta e Meliga
- **id:** `70aed155-e3ab-42af-863e-2c26b786c822`
- **source:** onboarding
- **slug:** `affittacamere-carignano-tra-menta-e-meliga-carignano`
- **città:** Carignano
- **indirizzo:** Str. Piobesi, 25, 10041 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/affittacamere-carignano-tra-menta-e-meliga-carignano
- **sito:** https://www.tramentaemeliga.it/
- **Google Maps:** https://maps.google.com/?cid=10299521567911046979&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/affittacamere-carignano-tra-menta-e-meliga-carignano.it.html

### 15. Agriturismo Cascina Gai
- **id:** `6ef4dea4-218b-4423-937c-6dac7c5c5c6b`
- **source:** onboarding
- **slug:** `agriturismo-cascina-gai-carignano`
- **città:** Carignano
- **indirizzo:** Regione Ponte Po, 22, 10041 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-cascina-gai-carignano
- **sito:** https://www.agriturismocascinagai.it/
- **Google Maps:** https://maps.google.com/?cid=127206488723335334&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-cascina-gai-carignano.it.html

### 16. b&b D'or dublè
- **id:** `165c4565-00f7-4160-a1d9-baeb368eed93`
- **source:** onboarding
- **slug:** `b-b-d-or-duble-carignano`
- **città:** Carignano
- **indirizzo:** Via Garavella, 12, 10041 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-d-or-duble-carignano
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16666217671336581420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-d-or-duble-carignano.it.html

### 17. Bed & Breakfast Renato di Savoia
- **id:** `3ec5b448-ae84-427a-b909-1f745168eb86`
- **source:** onboarding
- **slug:** `bed-breakfast-renato-di-savoia-carignano`
- **città:** Carignano
- **indirizzo:** Via Borgo Vecchio, 6, 10041 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-breakfast-renato-di-savoia-carignano
- **sito:** https://www.renato-di-savoia-bed-e-breakfast.it/
- **Google Maps:** https://maps.google.com/?cid=10436836548710602303&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-breakfast-renato-di-savoia-carignano.it.html

### 18. Cascina La Villa
- **id:** `98275fbe-5c11-4235-a1ea-c89c4328cc96`
- **source:** onboarding
- **slug:** `cascina-la-villa-carignano`
- **città:** Carignano
- **indirizzo:** Corso Vinovo, 191, 10041 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cascina-la-villa-carignano
- **sito:** https://www.facebook.com/cascinalavilla/
- **Google Maps:** https://maps.google.com/?cid=15442599269737158174&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cascina-la-villa-carignano.it.html

### 19. Il Trattore Bed & Breakfast
- **id:** `96699690-9a1f-4937-b640-8f0cf99d8265`
- **source:** onboarding
- **slug:** `il-trattore-bed-breakfast-carignano`
- **città:** Carignano
- **indirizzo:** Frazione Gorra, 29, 10024 Carignano TO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/il-trattore-bed-breakfast-carignano
- **sito:** http://www.iltrattorebeb.com/
- **Google Maps:** https://maps.google.com/?cid=7165062569272487885&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/il-trattore-bed-breakfast-carignano.it.html

### 20. b&b le magnolie
- **id:** `be2ec7b1-1628-4535-a00a-449f111f9f7b`
- **source:** onboarding
- **slug:** `b-b-le-magnolie-carimate`
- **città:** Carimate
- **indirizzo:** Via del Golf, 51, 22060 Carimate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-magnolie-carimate
- **sito:** http://b-b-le-magnolie.org.es/
- **Google Maps:** https://maps.google.com/?cid=8288722801341486844&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-magnolie-carimate.it.html

### 21. Bed and Breakfast. ViadelGolf41
- **id:** `21727397-7081-4d36-bd5f-87df3240a2f1`
- **source:** onboarding
- **slug:** `bed-and-breakfast-viadelgolf41-carimate`
- **città:** Carimate
- **indirizzo:** Strada Privata del Golf, 41, 22060 Carimate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/bed-and-breakfast-viadelgolf41-carimate
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=7316149981719929071&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/bed-and-breakfast-viadelgolf41-carimate.it.html

### 22. Castello di Carimate
- **id:** `0b0818dd-38c9-49cb-a303-2f8e3df5cb12`
- **source:** onboarding
- **slug:** `castello-di-carimate-carimate`
- **città:** Carimate
- **indirizzo:** Piazza Castello, 1, 22060 Carimate CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/castello-di-carimate-carimate
- **sito:** https://www.icastelli.net/it/castello-di-carimate-hotel-spa
- **Google Maps:** https://maps.google.com/?cid=4422270802955993029&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/castello-di-carimate-carimate.it.html

### 23. Lake Como Golf Hotel
- **id:** `ea493816-0c8e-4ffe-9935-4c637047c0cd`
- **source:** onboarding
- **slug:** `lake-como-golf-hotel-carimate`
- **città:** Carimate
- **indirizzo:** Piazza Spallino, 2, 22060 Montesolaro CO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/lake-como-golf-hotel-carimate
- **sito:** http://www.lakecomogolfhotel.com/
- **Google Maps:** https://maps.google.com/?cid=4473901829809916100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/lake-como-golf-hotel-carimate.it.html

### 24. Building Hotel Caserta
- **id:** `04ba3b45-500f-43a8-bcac-1b483582f65e`
- **source:** onboarding
- **slug:** `building-hotel-caserta-carinaro`
- **città:** Carinaro
- **indirizzo:** Zona Industriale, 81032 Carinaro CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/building-hotel-caserta-carinaro
- **sito:** https://www.buildinghotelcaserta.it/
- **Google Maps:** https://maps.google.com/?cid=351055981493967219&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/building-hotel-caserta-carinaro.it.html

### 25. Building hotel napoli
- **id:** `88fd48c2-942b-4fd2-b202-c0cc87df1536`
- **source:** onboarding
- **slug:** `building-hotel-napoli-carinaro`
- **città:** Carinaro
- **indirizzo:** Str. Consortile, 81032 Carinaro CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/building-hotel-napoli-carinaro
- **sito:** https://www.buildinghotelcaserta.it/contatti/
- **Google Maps:** https://maps.google.com/?cid=484121410734209160&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/building-hotel-napoli-carinaro.it.html

### 26. Hangar Hotel
- **id:** `d9dcd082-707d-4f36-881a-73debf3b7090`
- **source:** onboarding
- **slug:** `hangar-hotel-carinaro`
- **città:** Carinaro
- **indirizzo:** Aversa Nord, Str. Consortile, 81031 Asi CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hangar-hotel-carinaro
- **sito:** http://www.hangarhotel.it/
- **Google Maps:** https://maps.google.com/?cid=9884446493820093402&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hangar-hotel-carinaro.it.html

### 27. Inn Naples Airport
- **id:** `0c5efbc0-86f4-41a7-bbb3-de7eb03c9896`
- **source:** onboarding
- **slug:** `inn-naples-airport-carinaro`
- **città:** Carinaro
- **indirizzo:** Via Boscariello, 81030 Gricignano di Aversa CE
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/inn-naples-airport-carinaro
- **sito:** https://www.marriott.com/en-us/hotels/napnn-inn-naples-airport/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0
- **Google Maps:** https://maps.google.com/?cid=6570542840432713569&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/inn-naples-airport-carinaro.it.html

### 28. Camera 81 Homestay
- **id:** `c494b27d-7df3-4c2d-938e-9821c6747667`
- **source:** onboarding
- **slug:** `camera-81-homestay-carini`
- **città:** Carini
- **indirizzo:** Via Enrico Berlinguer, 81, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/camera-81-homestay-carini
- **sito:** https://depandance.bedsandhotels.com/
- **Google Maps:** https://maps.google.com/?cid=7085019030911252100&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/camera-81-homestay-carini.it.html

### 29. Cappuccini Green Relax
- **id:** `849930c3-1ff2-4a45-ad55-01ca5fae191e`
- **source:** onboarding
- **slug:** `cappuccini-green-relax-carini`
- **città:** Carini
- **indirizzo:** Via Antonino Curreri, 144, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/cappuccini-green-relax-carini
- **sito:** https://www.cappuccinigreenrelax.com/
- **Google Maps:** https://maps.google.com/?cid=15377417060959372627&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/cappuccini-green-relax-carini.it.html

### 30. Casa di Lele
- **id:** `7aa6f2da-9e47-4a8b-bc94-22cd2463a3c8`
- **source:** onboarding
- **slug:** `casa-di-lele-carini`
- **città:** Carini
- **indirizzo:** Via Pastificio, 17, 90044 Carini PA
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/casa-di-lele-carini
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=9082084310471072649&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/casa-di-lele-carini.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```

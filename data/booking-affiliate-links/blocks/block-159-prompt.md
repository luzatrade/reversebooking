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

## Batch 159 / 656 (30 strutture)

Per ogni struttura restituisci **booking_com_url** (pagina hotel su booking.com, senza parametri aid/label/sid di terzi).
Se non trovi match affidabile → `null` e motivo breve in `booking_match_note`.

### 1. guest house orsini
- **id:** `4fa5bf44-3cb3-46db-a07f-b9589685eec7`
- **source:** onboarding
- **slug:** `guest-house-orsini-benevento`
- **città:** Benevento
- **indirizzo:** via Madonnelle, 18, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/guest-house-orsini-benevento
- **sito:** https://guest-house-orsini.bellaitaliaholidays.top/
- **Google Maps:** https://maps.google.com/?cid=9032959273089825708&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/guest-house-orsini-benevento.it.html

### 2. Hotel Antiche Terme
- **id:** `ad8382fb-cd82-46fa-975a-6b6c8c33ecc1`
- **source:** onboarding
- **slug:** `hotel-antiche-terme-benevento`
- **città:** Benevento
- **indirizzo:** Via Posillipo, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-antiche-terme-benevento
- **sito:** http://www.hotelanticheterme.com/
- **Google Maps:** https://maps.google.com/?cid=5840656800112831466&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-antiche-terme-benevento.it.html

### 3. Hotel DG Garden
- **id:** `82d823d3-494c-4bb0-ae14-d40d3117a049`
- **source:** onboarding
- **slug:** `hotel-dg-garden-benevento`
- **città:** Benevento
- **indirizzo:** Via dei Liguri Bebiani, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-dg-garden-benevento
- **sito:** http://www.dggarden.com/
- **Google Maps:** https://maps.google.com/?cid=9536720835745095978&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-dg-garden-benevento.it.html

### 4. Hotel il Molino
- **id:** `e8bfeb34-47b8-4307-a00f-813eafb7d768`
- **source:** onboarding
- **slug:** `hotel-il-molino-benevento`
- **città:** Benevento
- **indirizzo:** Via dei Mulini, 48, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-il-molino-benevento
- **sito:** https://hotel-il-molino.albergatore.top/
- **Google Maps:** https://maps.google.com/?cid=2318419294792398228&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-il-molino-benevento.it.html

### 5. Hotel Lemi
- **id:** `7b3d7122-1627-4dfa-9b09-c7de417b4806`
- **source:** onboarding
- **slug:** `hotel-lemi-benevento`
- **città:** Benevento
- **indirizzo:** Contrada Collepiano, 82030 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-lemi-benevento
- **sito:** http://www.hotellemi.com/
- **Google Maps:** https://maps.google.com/?cid=18254252594420941960&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-lemi-benevento.it.html

### 6. Hotel Villa Traiano
- **id:** `f9ac3b07-f08b-4089-9435-7b1119249eda`
- **source:** onboarding
- **slug:** `hotel-villa-traiano-benevento`
- **città:** Benevento
- **indirizzo:** Viale dei Rettori, 9, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-villa-traiano-benevento
- **sito:** https://www.villatraiano.com/
- **Google Maps:** https://maps.google.com/?cid=4960877805651931036&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-villa-traiano-benevento.it.html

### 7. Janara - Santa Sofia
- **id:** `231f95f2-bfbb-43e9-9a97-5b0323a2a2a7`
- **source:** onboarding
- **slug:** `janara-santa-sofia-benevento`
- **città:** Benevento
- **indirizzo:** Via Annunziata, 48, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/janara-santa-sofia-benevento
- **sito:** https://www.janara.net/
- **Google Maps:** https://maps.google.com/?cid=16177018596820312486&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/janara-santa-sofia-benevento.it.html

### 8. La Corte degli Archi
- **id:** `856ad4d9-a719-459a-bdf3-dbb04574afe2`
- **source:** onboarding
- **slug:** `la-corte-degli-archi-benevento`
- **città:** Benevento
- **indirizzo:** Via Carlo Torre, 14, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-corte-degli-archi-benevento
- **sito:** http://cortedegliarchi.it/
- **Google Maps:** https://maps.google.com/?cid=12482842406936260758&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-corte-degli-archi-benevento.it.html

### 9. La Fara B&B
- **id:** `74838713-ec73-42e9-b7dd-52b1824871cc`
- **source:** onboarding
- **slug:** `la-fara-b-b-benevento`
- **città:** Benevento
- **indirizzo:** Via Capitano Salvatore Rampone, 53, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/la-fara-b-b-benevento
- **sito:** http://www.lafarabb.com/
- **Google Maps:** https://maps.google.com/?cid=14528221669860704935&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/la-fara-b-b-benevento.it.html

### 10. Palazzo dei Catenielli 63 B&B
- **id:** `46926e49-62ef-4c67-a7dc-291664da391b`
- **source:** onboarding
- **slug:** `palazzo-dei-catenielli-63-b-b-benevento`
- **città:** Benevento
- **indirizzo:** Viale Principe di Napoli, 63, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/palazzo-dei-catenielli-63-b-b-benevento
- **sito:** https://roomconnecter.eu/palazzo-dei-catinelli-63-benevento
- **Google Maps:** https://maps.google.com/?cid=15862476859269782057&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/palazzo-dei-catenielli-63-b-b-benevento.it.html

### 11. Parva Vinea
- **id:** `9e4b6a13-1a41-4a3b-803d-773e07cfb15c`
- **source:** onboarding
- **slug:** `parva-vinea-benevento`
- **città:** Benevento
- **indirizzo:** Via Filippo Serino, 26, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/parva-vinea-benevento
- **sito:** http://www.parvavinea.it/
- **Google Maps:** https://maps.google.com/?cid=2687598336985881226&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/parva-vinea-benevento.it.html

### 12. SOTTARCO B&Benevento
- **id:** `be33b822-088c-4254-9208-0732a416d690`
- **source:** onboarding
- **slug:** `sottarco-b-benevento-benevento`
- **città:** Benevento
- **indirizzo:** Via S. Pasquale, 22, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/sottarco-b-benevento-benevento
- **sito:** https://www.booking.com/hotel/it/sottarco-b-amp-benevento.it.html
- **Google Maps:** https://maps.google.com/?cid=6634309650749133031&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/sottarco-b-benevento-benevento.it.html

### 13. Traiano Rooms
- **id:** `95780bef-c4c0-4b43-a0f7-d891874d7eec`
- **source:** onboarding
- **slug:** `traiano-rooms-benevento`
- **città:** Benevento
- **indirizzo:** Via Cupa Santa Lucia, 66, 82100 Benevento BN
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/traiano-rooms-benevento
- **sito:** https://www.booking.com/hotel/it/traiano-rooms.it.html?label=gen173nr-10CAsocUINdHJhaWFuby1yb29tc0gzWARocYgBAZgBM7gBF8gBDNgBA-gBAfgBAYgCAagCAbgCxc-HyQbAAgHSAiQ5ZWMyODNmNy1kMWIzLTRlNzAtYmI2Yy00NGU2Y2Y4NzM4ZTbYAgHgAgE&sid=727384532eb10a746664ba5d2d80a97b&dist=0&keep_landing=1&sb_price_type=total&type=total&
- **Google Maps:** https://maps.google.com/?cid=15586455013327562988&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/traiano-rooms-benevento.it.html

### 14. B&B Il Cascinale
- **id:** `a2773ed1-f37c-4189-9d49-5df464e75a89`
- **source:** onboarding
- **slug:** `b-b-il-cascinale-benna`
- **città:** Benna
- **indirizzo:** Via Re Umberto I, 43, 13871 Benna BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cascinale-benna
- **sito:** https://lakesit.cyou/il-cascinale-faxtd6
- **Google Maps:** https://maps.google.com/?cid=17067291120733494744&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cascinale-benna.it.html

### 15. B&B Il Cigno
- **id:** `217a93e5-05c4-4ff1-ad7e-291a44c647be`
- **source:** onboarding
- **slug:** `b-b-il-cigno-balocco`
- **città:** Benna
- **indirizzo:** Via Guglielmo Oberdan, 1, 13871 Benna BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-il-cigno-balocco
- **sito:** https://saveit.cyou/il-cigno-qu63ah
- **Google Maps:** https://maps.google.com/?cid=11572889761494033590&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-il-cigno-balocco.it.html

### 16. M-AppHotel
- **id:** `433f1945-305c-4469-99be-8d92b526d162`
- **source:** onboarding
- **slug:** `m-apphotel-benna`
- **città:** Benna
- **indirizzo:** SP230, 6, 13871 Zona Industriale Campogrande BI
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/m-apphotel-benna
- **sito:** https://mapphotel.it/home
- **Google Maps:** https://maps.google.com/?cid=967941523980630783&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/m-apphotel-benna.it.html

### 17. B&B Le Palme
- **id:** `3f974780-6604-4523-9310-9a4f004badf6`
- **source:** onboarding
- **slug:** `b-b-le-palme-bentivoglio`
- **città:** Bentivoglio
- **indirizzo:** Via Rotonda Segnatello, 3/3, 40010 Bentivoglio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-palme-bentivoglio
- **sito:** http://bnb-lepalme-bologna.com.es/
- **Google Maps:** https://maps.google.com/?cid=1874449084333504138&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-palme-bentivoglio.it.html

### 18. Ben Ti Voglio BeB
- **id:** `d7a747e3-1690-4488-8ee4-f676892c9757`
- **source:** onboarding
- **slug:** `ben-ti-voglio-beb-bentivoglio`
- **città:** Bentivoglio
- **indirizzo:** Via S. Pertini, 24 Via F.lli Cervi, 13 Vicinanza Ospedale e Interporto, 40010 Bentivoglio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/ben-ti-voglio-beb-bentivoglio
- **sito:** http://www.bentivogliobeb.it/
- **Google Maps:** https://maps.google.com/?cid=14675916342632930714&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/ben-ti-voglio-beb-bentivoglio.it.html

### 19. Hotel Bentivoglio
- **id:** `7ee5ea0a-fe8f-4369-bbc0-90d2fb4bc115`
- **source:** onboarding
- **slug:** `hotel-bentivoglio-bentivoglio`
- **città:** Bentivoglio
- **indirizzo:** Piazza Carlo Alberto Pizzardi, 1, 40010 Bentivoglio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-bentivoglio-bentivoglio
- **sito:** https://www.hotelbentivoglio.it/
- **Google Maps:** https://maps.google.com/?cid=13900010712175415898&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-bentivoglio-bentivoglio.it.html

### 20. Hotel Marconi
- **id:** `b9c846b9-26da-42ea-b953-d62a1fcab70d`
- **source:** onboarding
- **slug:** `hotel-marconi-bentivoglio`
- **città:** Bentivoglio
- **indirizzo:** SP3, Trasversale di Pianura, 2/c, 40010 Bentivoglio BO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-marconi-bentivoglio
- **sito:** http://www.marconi-hotel.com/
- **Google Maps:** https://maps.google.com/?cid=12524542046436535383&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-marconi-bentivoglio.it.html

### 21. B&B Carmen
- **id:** `17660f34-baa6-4d7e-8add-3a3b1281e59a`
- **source:** onboarding
- **slug:** `b-b-carmen-berbenno`
- **città:** Berbenno
- **indirizzo:** Via Busi Cariani, 12, 24015 Fuipiano Al Brembo BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-carmen-berbenno
- **sito:** http://www.carmenapartment.it/
- **Google Maps:** https://maps.google.com/?cid=1282429438708077360&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-carmen-berbenno.it.html

### 22. B&B I Baloss
- **id:** `b8f3a356-4049-465c-ad69-c81960fd3630`
- **source:** onboarding
- **slug:** `b-b-i-baloss-berbenno`
- **città:** Berbenno
- **indirizzo:** Via Europa, 25, 24030 Berbenno BG
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-i-baloss-berbenno
- **sito:** http://ibaloss.com/
- **Google Maps:** https://maps.google.com/?cid=4434084299112598207&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-i-baloss-berbenno.it.html

### 23. Foresteria Traversi
- **id:** `ae21a738-4873-4de3-8947-99861d4818a5`
- **source:** onboarding
- **slug:** `foresteria-traversi-ardenno`
- **città:** Berbenno
- **indirizzo:** Via Adua, 51, 23010 Berbenno di Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/foresteria-traversi-ardenno
- **sito:** http://foresteriatraversi.it/
- **Google Maps:** https://maps.google.com/?cid=5554167716394448289&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/foresteria-traversi-ardenno.it.html

### 24. Trattoria Traversi
- **id:** `72838b87-9ae7-448f-b31e-b7d975df55e0`
- **source:** onboarding
- **slug:** `trattoria-traversi-ardenno`
- **città:** Berbenno
- **indirizzo:** Via Adua, 32, 23010 Berbenno di Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/trattoria-traversi-ardenno
- **sito:** —
- **Google Maps:** https://maps.google.com/?cid=16694669321589814026&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/trattoria-traversi-ardenno.it.html

### 25. Agriturismo Olmo
- **id:** `66f15a0f-7948-4f28-9b18-0f9535a84f03`
- **source:** onboarding
- **slug:** `agriturismo-olmo-berbenno-di-valtellina`
- **città:** Berbenno di Valtellina
- **indirizzo:** Frazione Ponchiera, 500, 23100 Ponchiera SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-olmo-berbenno-di-valtellina
- **sito:** http://www.agriolmo.it/
- **Google Maps:** https://maps.google.com/?cid=3904658875176110075&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-olmo-berbenno-di-valtellina.it.html

### 26. B&B Le Ruote
- **id:** `f24aa7bd-eb16-4219-a7bd-24293f1855f4`
- **source:** onboarding
- **slug:** `b-b-le-ruote-berbenno-di-valtellina`
- **città:** Berbenno di Valtellina
- **indirizzo:** Via Mulini, 128, 23010 Berbenno di Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/b-b-le-ruote-berbenno-di-valtellina
- **sito:** https://recommendedbyeli.com/le-ruote-berbenno-di-valtellina-italy
- **Google Maps:** https://maps.google.com/?cid=4445827345127665419&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/b-b-le-ruote-berbenno-di-valtellina.it.html

### 27. Hotel Ristorante Salyut Centro Congressi
- **id:** `23f05cc8-9e5f-46b7-a7eb-326dac0b706f`
- **source:** onboarding
- **slug:** `hotel-ristorante-salyut-centro-congressi-berbenno-di-valtellina`
- **città:** Berbenno di Valtellina
- **indirizzo:** Via Nazionale, 1297, 23010 Berbenno di Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/hotel-ristorante-salyut-centro-congressi-berbenno-di-valtellina
- **sito:** http://www.hotelsalyut.com/
- **Google Maps:** https://maps.google.com/?cid=9792967850933527059&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/hotel-ristorante-salyut-centro-congressi-berbenno-di-valtellina.it.html

### 28. Le Corti Dei Sassi
- **id:** `45e47e97-5444-45d5-8041-20da7ea56601`
- **source:** onboarding
- **slug:** `le-corti-dei-sassi-berbenno-di-valtellina`
- **città:** Berbenno di Valtellina
- **indirizzo:** Via Giuseppe Garibaldi, 115, 23010 Berbenno di Valtellina SO
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/le-corti-dei-sassi-berbenno-di-valtellina
- **sito:** https://www.lecortideisassi.it/
- **Google Maps:** https://maps.google.com/?cid=10144613163453746967&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/le-corti-dei-sassi-berbenno-di-valtellina.it.html

### 29. Agriturismo e Azienda Agricola IL MULINO DELLA ROCCA
- **id:** `9fb68716-c296-409d-bccc-834d6bbd681d`
- **source:** onboarding
- **slug:** `agriturismo-e-azienda-agricola-il-mulino-della-r-berceto`
- **città:** Berceto
- **indirizzo:** Roccaprebalza, 29A, 43042 Berceto PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-e-azienda-agricola-il-mulino-della-r-berceto
- **sito:** http://www.ilmulinodellarocca.it/
- **Google Maps:** https://maps.google.com/?cid=8905280078609107030&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-e-azienda-agricola-il-mulino-della-r-berceto.it.html

### 30. Agriturismo I Tre Colli
- **id:** `eb07a8a6-58ae-406d-a179-1b41c7cdb106`
- **source:** onboarding
- **slug:** `agriturismo-i-tre-colli-berceto`
- **città:** Berceto
- **indirizzo:** Via Vittorio Veneto, 85, 43045 Rubbiano PR
- **HotelsDrop:** https://www.hotelsdrop.com/it/hotel/agriturismo-i-tre-colli-berceto
- **sito:** https://www.agriturismoitrecolli.it/
- **Google Maps:** https://maps.google.com/?cid=1658505540956378099&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA
- **ipotesi URL Booking (solo riferimento):** https://www.booking.com/hotel/it/agriturismo-i-tre-colli-berceto.it.html

---

Restituisci **solo** JSON array (nessun markdown fence), un oggetto per struttura:

```json
[{"id":"uuid","booking_com_url":"https://www.booking.com/hotel/...","booking_match_note":"opzionale"}]
```
